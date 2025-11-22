package repository

import (
    "fmt"
    "strings"

    "github.com/wahidanDev/todo-app/internal/models"
    "gorm.io/gorm"
)

type TodoRepository interface {
    Create(todo *models.Todo) error
    GetByID(id uint) (*models.Todo, error)
    GetAll(filters models.TodoFilters) ([]models.Todo, int64, error)
    Update(todo *models.Todo) error
    Delete(id uint) error
    ToggleComplete(id uint) error
}

type todoRepository struct {
    db *gorm.DB
}

func NewTodoRepository(db *gorm.DB) TodoRepository {
    return &todoRepository{db: db}
}

func (r *todoRepository) Create(todo *models.Todo) error {
    return r.db.Create(todo).Error
}

func (r *todoRepository) GetByID(id uint) (*models.Todo, error) {
    var todo models.Todo
    err := r.db.Preload("Category").First(&todo, id).Error
    if err != nil {
        return nil, err
    }
    return &todo, nil
}

func (r *todoRepository) GetAll(filters models.TodoFilters) ([]models.Todo, int64, error) {
    var todos []models.Todo
    var total int64

    query := r.db.Model(&models.Todo{})

    // Apply filters
    if filters.Search != "" {
        search := "%" + strings.ToLower(filters.Search) + "%"
        query = query.Where("LOWER(title) LIKE ?", search)
    }

    if filters.CategoryID != nil {
        query = query.Where("category_id = ?", *filters.CategoryID)
    }

    if filters.Priority != "" {
        query = query.Where("priority = ?", filters.Priority)
    }

    if filters.Completed != nil {
        query = query.Where("completed = ?", *filters.Completed)
    }

    // Count total
    query.Count(&total)

    // Sorting
    sortBy := "created_at"
    if filters.SortBy != "" {
        sortBy = filters.SortBy
    }

    sortOrder := "DESC"
    if filters.SortOrder != "" {
        sortOrder = strings.ToUpper(filters.SortOrder)
    }

    orderClause := fmt.Sprintf("%s %s", sortBy, sortOrder)

    // Pagination
    offset := (filters.Page - 1) * filters.Limit
    err := query.
        Preload("Category").
        Order(orderClause).
        Limit(filters.Limit).
        Offset(offset).
        Find(&todos).Error

    if err != nil {
        return nil, 0, err
    }

    return todos, total, nil
}

func (r *todoRepository) Update(todo *models.Todo) error {
    return r.db.Save(todo).Error
}

func (r *todoRepository) Delete(id uint) error {
    return r.db.Delete(&models.Todo{}, id).Error
}

func (r *todoRepository) ToggleComplete(id uint) error {
    return r.db.Model(&models.Todo{}).
        Where("id = ?", id).
        Update("completed", gorm.Expr("NOT completed")).
        Error
}