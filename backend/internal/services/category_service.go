package services

import (
    "errors"

    "github.com/wahidanDev/todo-app/internal/models"
    "github.com/wahidanDev/todo-app/internal/repository"
    "gorm.io/gorm"
)

type CategoryService interface {
    CreateCategory(req models.CreateCategoryRequest) (*models.Category, error)
    GetCategoryByID(id uint) (*models.Category, error)
    GetAllCategories() ([]models.Category, error)
    UpdateCategory(id uint, req models.UpdateCategoryRequest) (*models.Category, error)
    DeleteCategory(id uint) error
}

type categoryService struct {
    repo repository.CategoryRepository
}

func NewCategoryService(repo repository.CategoryRepository) CategoryService {
    return &categoryService{repo: repo}
}

func (s *categoryService) CreateCategory(req models.CreateCategoryRequest) (*models.Category, error) {
    category := &models.Category{
        Name:  req.Name,
        Color: req.Color,
    }

    if err := s.repo.Create(category); err != nil {
        return nil, err
    }

    return category, nil
}

func (s *categoryService) GetCategoryByID(id uint) (*models.Category, error) {
    category, err := s.repo.GetByID(id)
    if err != nil {
        if errors.Is(err, gorm.ErrRecordNotFound) {
            return nil, errors.New("category not found")
        }
        return nil, err
    }
    return category, nil
}

func (s *categoryService) GetAllCategories() ([]models.Category, error) {
    return s.repo.GetAll()
}

func (s *categoryService) UpdateCategory(id uint, req models.UpdateCategoryRequest) (*models.Category, error) {
    category, err := s.repo.GetByID(id)
    if err != nil {
        if errors.Is(err, gorm.ErrRecordNotFound) {
            return nil, errors.New("category not found")
        }
        return nil, err
    }

    if req.Name != "" {
        category.Name = req.Name
    }
    if req.Color != "" {
        category.Color = req.Color
    }

    if err := s.repo.Update(category); err != nil {
        return nil, err
    }

    return category, nil
}

func (s *categoryService) DeleteCategory(id uint) error {
    _, err := s.repo.GetByID(id)
    if err != nil {
        if errors.Is(err, gorm.ErrRecordNotFound) {
            return errors.New("category not found")
        }
        return err
    }

    return s.repo.Delete(id)
}