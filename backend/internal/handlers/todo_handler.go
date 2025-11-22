package handlers

import (
    "net/http"
    "strconv"

    "github.com/gin-gonic/gin"
    "github.com/wahidanDev/todo-app/internal/models"
    "github.com/wahidanDev/todo-app/internal/services"
)

type TodoHandler struct {
    service services.TodoService
}

func NewTodoHandler(service services.TodoService) *TodoHandler {
    return &TodoHandler{service: service}
}

// CreateTodo creates a new todo
func (h *TodoHandler) CreateTodo(c *gin.Context) {
    var req models.CreateTodoRequest
    if err := c.ShouldBindJSON(&req); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }

    todo, err := h.service.CreateTodo(req)
    if err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
        return
    }

    c.JSON(http.StatusCreated, todo)
}

// GetTodo gets a specific todo by ID
func (h *TodoHandler) GetTodo(c *gin.Context) {
    id, err := strconv.ParseUint(c.Param("id"), 10, 32)
    if err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid ID"})
        return
    }

    todo, err := h.service.GetTodoByID(uint(id))
    if err != nil {
        c.JSON(http.StatusNotFound, gin.H{"error": err.Error()})
        return
    }

    c.JSON(http.StatusOK, todo)
}

// GetAllTodos gets all todos with pagination and filters
func (h *TodoHandler) GetAllTodos(c *gin.Context) {
    filters := models.TodoFilters{
        Search:    c.Query("search"),
        Page:      parseIntQuery(c, "page", 1),
        Limit:     parseIntQuery(c, "limit", 10),
        SortBy:    c.Query("sort_by"),
        SortOrder: c.Query("sort_order"),
    }

    // Parse category_id
    if categoryIDStr := c.Query("category_id"); categoryIDStr != "" {
        categoryID, err := strconv.ParseUint(categoryIDStr, 10, 32)
        if err == nil {
            id := uint(categoryID)
            filters.CategoryID = &id
        }
    }

    // Parse priority
    if priority := c.Query("priority"); priority != "" {
        filters.Priority = priority
    }

    // Parse completed
    if completedStr := c.Query("completed"); completedStr != "" {
        completed, err := strconv.ParseBool(completedStr)
        if err == nil {
            filters.Completed = &completed
        }
    }

    response, err := h.service.GetAllTodos(filters)
    if err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
        return
    }

    c.JSON(http.StatusOK, response)
}

// UpdateTodo updates an existing todo
func (h *TodoHandler) UpdateTodo(c *gin.Context) {
    id, err := strconv.ParseUint(c.Param("id"), 10, 32)
    if err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid ID"})
        return
    }

    var req models.UpdateTodoRequest
    if err := c.ShouldBindJSON(&req); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }

    todo, err := h.service.UpdateTodo(uint(id), req)
    if err != nil {
        c.JSON(http.StatusNotFound, gin.H{"error": err.Error()})
        return
    }

    c.JSON(http.StatusOK, todo)
}

// DeleteTodo deletes a todo
func (h *TodoHandler) DeleteTodo(c *gin.Context) {
    id, err := strconv.ParseUint(c.Param("id"), 10, 32)
    if err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid ID"})
        return
    }

    if err := h.service.DeleteTodo(uint(id)); err != nil {
        c.JSON(http.StatusNotFound, gin.H{"error": err.Error()})
        return
    }

    c.JSON(http.StatusNoContent, nil)
}

// ToggleComplete toggles the completion status of a todo
func (h *TodoHandler) ToggleComplete(c *gin.Context) {
    id, err := strconv.ParseUint(c.Param("id"), 10, 32)
    if err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid ID"})
        return
    }

    todo, err := h.service.ToggleComplete(uint(id))
    if err != nil {
        c.JSON(http.StatusNotFound, gin.H{"error": err.Error()})
        return
    }

    c.JSON(http.StatusOK, todo)
}

// Helper function to parse integer query parameters
func parseIntQuery(c *gin.Context, key string, defaultValue int) int {
    if value := c.Query(key); value != "" {
        if intValue, err := strconv.Atoi(value); err == nil {
            return intValue
        }
    }
    return defaultValue
}