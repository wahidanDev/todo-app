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
    type MockTodoRepository struct {
        mock.Mock
    }

    func (m *MockTodoRepository) Create(todo *models.Todo) error {
        args := m.Called(todo)
        return args.Error(0)
    }

    func (m *MockTodoRepository) GetByID(id uint) (*models.Todo, error) {
        args := m.Called(id)
        if args.Get(0) == nil {
            return nil, args.Error(1)
        }
        return args.Get(0).(*models.Todo), args.Error(1)
    }

    func (m *MockTodoRepository) GetAll(filters models.TodoFilters) ([]models.Todo, int64, error) {
        args := m.Called(filters)
        return args.Get(0).([]models.Todo), args.Get(1).(int64), args.Error(2)
    }

    func (m *MockTodoRepository) Update(todo *models.Todo) error {
        args := m.Called(todo)
        return args.Error(0)
    }

    func (m *MockTodoRepository) Delete(id uint) error {
        args := m.Called(id)
        return args.Error(0)
    }

    func (m *MockTodoRepository) ToggleComplete(id uint) error {
        args := m.Called(id)
        return args.Error(0)
    }

    // Tests
    func TestCreateTodo_Success(t *testing.T) {
    mockRepo := new(MockTodoRepository)
    service := services.NewTodoService(mockRepo)

    req := models.CreateTodoRequest{
        Title:       "Test Todo",
        Description: "Test Description",
        Priority:    "high",
    }

    expectedTodo := &models.Todo{
        ID:          1,
        Title:       req.Title,
        Description: req.Description,
        Priority:    req.Priority,
        Completed:   false,
    }

    // Mock Create
    mockRepo.
        On("Create", mock.AnythingOfType("*models.Todo")).
        Return(nil).
        Run(func(args mock.Arguments) {
            todo := args.Get(0).(*models.Todo)
            todo.ID = 1
        })

    // Mock GetByID after create
    mockRepo.On("GetByID", uint(1)).Return(expectedTodo, nil).Once()

    result, err := service.CreateTodo(req)

    assert.NoError(t, err)
    assert.NotNil(t, result)
    assert.Equal(t, expectedTodo.ID, result.ID)
    assert.Equal(t, expectedTodo.Title, result.Title)

    mockRepo.AssertExpectations(t)
}


    func TestGetTodoByID_Success(t *testing.T) {
        mockRepo := new(MockTodoRepository)
        service := services.NewTodoService(mockRepo)

        expectedTodo := &models.Todo{
            ID:          1,
            Title:       "Test Todo",
            Description: "Test Description",
            Completed:   false,
        }

        mockRepo.On("GetByID", uint(1)).Return(expectedTodo, nil)

        result, err := service.GetTodoByID(1)

        assert.NoError(t, err)
        assert.NotNil(t, result)
        assert.Equal(t, expectedTodo.ID, result.ID)
        assert.Equal(t, expectedTodo.Title, result.Title)
        mockRepo.AssertExpectations(t)
    }

    func TestGetTodoByID_NotFound(t *testing.T) {
        mockRepo := new(MockTodoRepository)
        service := services.NewTodoService(mockRepo)

        mockRepo.On("GetByID", uint(999)).Return(nil, gorm.ErrRecordNotFound)

        result, err := service.GetTodoByID(999)

        assert.Error(t, err)
        assert.Nil(t, result)
        assert.Equal(t, "todo not found", err.Error())
        mockRepo.AssertExpectations(t)
    }

    func TestGetAllTodos_Success(t *testing.T) {
        mockRepo := new(MockTodoRepository)
        service := services.NewTodoService(mockRepo)

        filters := models.TodoFilters{
            Page:  1,
            Limit: 10,
        }

        expectedTodos := []models.Todo{
            {ID: 1, Title: "Todo 1", Completed: false},
            {ID: 2, Title: "Todo 2", Completed: true},
        }

        mockRepo.On("GetAll", filters).Return(expectedTodos, int64(2), nil)

        result, err := service.GetAllTodos(filters)

        assert.NoError(t, err)
        assert.NotNil(t, result)
        assert.Equal(t, 2, len(result.Data.([]models.Todo)))
        assert.Equal(t, int64(2), result.Pagination.Total)
        mockRepo.AssertExpectations(t)
    }

    func TestUpdateTodo_Success(t *testing.T) {
        mockRepo := new(MockTodoRepository)
        service := services.NewTodoService(mockRepo)

        existingTodo := &models.Todo{
            ID:          1,
            Title:       "Old Title",
            Description: "Old Description",
            Completed:   false,
        }

        updatedTitle := "New Title"
        req := models.UpdateTodoRequest{
            Title: updatedTitle,
        }

        updatedTodo := &models.Todo{
            ID:          1,
            Title:       updatedTitle,
            Description: "Old Description",
            Completed:   false,
        }

        mockRepo.On("GetByID", uint(1)).Return(existingTodo, nil).Once()
        mockRepo.On("Update", mock.AnythingOfType("*models.Todo")).Return(nil)
        mockRepo.On("GetByID", uint(1)).Return(updatedTodo, nil).Once()

        result, err := service.UpdateTodo(1, req)

        assert.NoError(t, err)
        assert.NotNil(t, result)
        assert.Equal(t, updatedTitle, result.Title)
        mockRepo.AssertExpectations(t)
    }

    func TestDeleteTodo_Success(t *testing.T) {
        mockRepo := new(MockTodoRepository)
        service := services.NewTodoService(mockRepo)

        existingTodo := &models.Todo{
            ID:    1,
            Title: "Test Todo",
        }

        mockRepo.On("GetByID", uint(1)).Return(existingTodo, nil)
        mockRepo.On("Delete", uint(1)).Return(nil)

        err := service.DeleteTodo(1)

        assert.NoError(t, err)
        mockRepo.AssertExpectations(t)
    }

    func TestDeleteTodo_NotFound(t *testing.T) {
        mockRepo := new(MockTodoRepository)
        service := services.NewTodoService(mockRepo)

        mockRepo.On("GetByID", uint(999)).Return(nil, gorm.ErrRecordNotFound)

        err := service.DeleteTodo(999)

        assert.Error(t, err)
        assert.Equal(t, "todo not found", err.Error())
        mockRepo.AssertExpectations(t)
    }

    func TestToggleComplete_Success(t *testing.T) {
        mockRepo := new(MockTodoRepository)
        service := services.NewTodoService(mockRepo)

        existingTodo := &models.Todo{
            ID:        1,
            Title:     "Test Todo",
            Completed: false,
        }

        toggledTodo := &models.Todo{
            ID:        1,
            Title:     "Test Todo",
            Completed: true,
        }

        mockRepo.On("GetByID", uint(1)).Return(existingTodo, nil).Once()
        mockRepo.On("ToggleComplete", uint(1)).Return(nil)
        mockRepo.On("GetByID", uint(1)).Return(toggledTodo, nil).Once()

        result, err := service.ToggleComplete(1)

        assert.NoError(t, err)
        assert.NotNil(t, result)
        assert.True(t, result.Completed)
        mockRepo.AssertExpectations(t)
    }