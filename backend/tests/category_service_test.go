package tests

import (
    "testing"

    "github.com/stretchr/testify/assert"
    "github.com/stretchr/testify/mock"
    "github.com/wahidanDev/todo-app/internal/models"
    "github.com/wahidanDev/todo-app/internal/services"
    "gorm.io/gorm"
)

// Mock Repository
type MockCategoryRepository struct {
    mock.Mock
}

func (m *MockCategoryRepository) Create(category *models.Category) error {
    args := m.Called(category)
    return args.Error(0)
}

func (m *MockCategoryRepository) GetByID(id uint) (*models.Category, error) {
    args := m.Called(id)
    if args.Get(0) == nil {
        return nil, args.Error(1)
    }
    return args.Get(0).(*models.Category), args.Error(1)
}

func (m *MockCategoryRepository) GetAll() ([]models.Category, error) {
    args := m.Called()
    return args.Get(0).([]models.Category), args.Error(1)
}

func (m *MockCategoryRepository) Update(category *models.Category) error {
    args := m.Called(category)
    return args.Error(0)
}

func (m *MockCategoryRepository) Delete(id uint) error {
    args := m.Called(id)
    return args.Error(0)
}

// Tests
func TestCreateCategory_Success(t *testing.T) {
    mockRepo := new(MockCategoryRepository)
    service := services.NewCategoryService(mockRepo)

    req := models.CreateCategoryRequest{
        Name:  "Work",
        Color: "#3B82F6",
    }

    mockRepo.On("Create", mock.AnythingOfType("*models.Category")).Return(nil)

    result, err := service.CreateCategory(req)

    assert.NoError(t, err)
    assert.NotNil(t, result)
    assert.Equal(t, req.Name, result.Name)
    assert.Equal(t, req.Color, result.Color)
    mockRepo.AssertExpectations(t)
}

func TestGetAllCategories_Success(t *testing.T) {
    mockRepo := new(MockCategoryRepository)
    service := services.NewCategoryService(mockRepo)

    expectedCategories := []models.Category{
        {ID: 1, Name: "Work", Color: "#3B82F6"},
        {ID: 2, Name: "Personal", Color: "#10B981"},
    }

    mockRepo.On("GetAll").Return(expectedCategories, nil)

    result, err := service.GetAllCategories()

    assert.NoError(t, err)
    assert.NotNil(t, result)
    assert.Equal(t, 2, len(result))
    assert.Equal(t, "Work", result[0].Name)
    mockRepo.AssertExpectations(t)
}

func TestUpdateCategory_Success(t *testing.T) {
    mockRepo := new(MockCategoryRepository)
    service := services.NewCategoryService(mockRepo)

    existingCategory := &models.Category{
        ID:    1,
        Name:  "Work",
        Color: "#3B82F6",
    }

    req := models.UpdateCategoryRequest{
        Name:  "Work Updated",
        Color: "#FF0000",
    }

    mockRepo.On("GetByID", uint(1)).Return(existingCategory, nil)
    mockRepo.On("Update", mock.AnythingOfType("*models.Category")).Return(nil)

    result, err := service.UpdateCategory(1, req)

    assert.NoError(t, err)
    assert.NotNil(t, result)
    assert.Equal(t, req.Name, result.Name)
    assert.Equal(t, req.Color, result.Color)
    mockRepo.AssertExpectations(t)
}

func TestDeleteCategory_Success(t *testing.T) {
    mockRepo := new(MockCategoryRepository)
    service := services.NewCategoryService(mockRepo)

    existingCategory := &models.Category{
        ID:    1,
        Name:  "Work",
        Color: "#3B82F6",
    }

    mockRepo.On("GetByID", uint(1)).Return(existingCategory, nil)
    mockRepo.On("Delete", uint(1)).Return(nil)

    err := service.DeleteCategory(1)

    assert.NoError(t, err)
    mockRepo.AssertExpectations(t)
}

func TestDeleteCategory_NotFound(t *testing.T) {
    mockRepo := new(MockCategoryRepository)
    service := services.NewCategoryService(mockRepo)

    mockRepo.On("GetByID", uint(999)).Return(nil, gorm.ErrRecordNotFound)

    err := service.DeleteCategory(999)

    assert.Error(t, err)
    assert.Equal(t, "category not found", err.Error())
    mockRepo.AssertExpectations(t)
}