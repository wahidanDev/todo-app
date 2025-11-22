package services

import (
    "errors"
    "math"

    "github.com/wahidanDev/todo-app/internal/models"
    "github.com/wahidanDev/todo-app/internal/repository"
    "gorm.io/gorm"
)

type TodoService interface {
    CreateTodo(req models.CreateTodoRequest) (*models.Todo, error)
    GetTodoByID(id uint) (*models.Todo, error)
    GetAllTodos(filters models.TodoFilters) (*models.PaginatedResponse, error)
    UpdateTodo(id uint, req models.UpdateTodoRequest) (*models.Todo, error)
    DeleteTodo(id uint) error
    ToggleComplete(id uint) (*models.Todo, error)
}

type todoService struct {
    repo repository.TodoRepository
}

func NewTodoService(repo repository.TodoRepository) TodoService {
    return &todoService{repo: repo}
}

func (s *todoService) CreateTodo(req models.CreateTodoRequest) (*models.Todo, error) {
    todo := &models.Todo{
        Title:       req.Title,
        Description: req.Description,
        CategoryID:  req.CategoryID,
        Priority:    req.Priority,
        DueDate:     req.DueDate,
        Completed:   false,
    }

    if err := s.repo.Create(todo); err != nil {
        return nil, err
    }

    // Reload to get category data
    return s.repo.GetByID(todo.ID)
}

func (s *todoService) GetTodoByID(id uint) (*models.Todo, error) {
    todo, err := s.repo.GetByID(id)
    if err != nil {
        if errors.Is(err, gorm.ErrRecordNotFound) {
            return nil, errors.New("todo not found")
        }
        return nil, err
    }
    return todo, nil
}

func (s *todoService) GetAllTodos(filters models.TodoFilters) (*models.PaginatedResponse, error) {
    // Set default values
    if filters.Page < 1 {
        filters.Page = 1
    }
    if filters.Limit < 1 {
        filters.Limit = 10
    }
    if filters.Limit > 100 {
        filters.Limit = 100
    }

    todos, total, err := s.repo.GetAll(filters)
    if err != nil {
        return nil, err
    }

    totalPages := int(math.Ceil(float64(total) / float64(filters.Limit)))

    response := &models.PaginatedResponse{
        Data: todos,
        Pagination: models.Pagination{
            CurrentPage: filters.Page,
            PerPage:     filters.Limit,
            Total:       total,
            TotalPages:  totalPages,
        },
    }

    return response, nil
}

func (s *todoService) UpdateTodo(id uint, req models.UpdateTodoRequest) (*models.Todo, error) {
    todo, err := s.repo.GetByID(id)
    if err != nil {
        if errors.Is(err, gorm.ErrRecordNotFound) {
            return nil, errors.New("todo not found")
        }
        return nil, err
    }

    // Update fields
    if req.Title != "" {
        todo.Title = req.Title
    }
    if req.Description != "" {
        todo.Description = req.Description
    }
    if req.Completed != nil {
        todo.Completed = *req.Completed
    }
    if req.CategoryID != nil {
        todo.CategoryID = req.CategoryID
    }
    if req.Priority != "" {
        todo.Priority = req.Priority
    }
    if req.DueDate != nil {
        todo.DueDate = req.DueDate
    }

    if err := s.repo.Update(todo); err != nil {
        return nil, err
    }

    return s.repo.GetByID(id)
}

func (s *todoService) DeleteTodo(id uint) error {
    // Check if exists
    _, err := s.repo.GetByID(id)
    if err != nil {
        if errors.Is(err, gorm.ErrRecordNotFound) {
            return errors.New("todo not found")
        }
        return err
    }

    return s.repo.Delete(id)
}

func (s *todoService) ToggleComplete(id uint) (*models.Todo, error) {
    // Check if exists
    _, err := s.repo.GetByID(id)
    if err != nil {
        if errors.Is(err, gorm.ErrRecordNotFound) {
            return nil, errors.New("todo not found")
        }
        return nil, err
    }

    if err := s.repo.ToggleComplete(id); err != nil {
        return nil, err
    }

    return s.repo.GetByID(id)
}