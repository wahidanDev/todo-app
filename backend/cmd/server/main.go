package main

import (
    "log"
    "os"

    "github.com/gin-gonic/gin"
    "github.com/joho/godotenv"
    "github.com/wahidanDev/todo-app/internal/database"
    "github.com/wahidanDev/todo-app/internal/handlers"
    "github.com/wahidanDev/todo-app/internal/middleware"
    "github.com/wahidanDev/todo-app/internal/repository"
    "github.com/wahidanDev/todo-app/internal/services"
)

func main() {
    // Load environment variables
    if err := godotenv.Load(); err != nil {
        log.Println("No .env file found, using system environment variables")
    }

    // Connect to database
    if err := database.ConnectDB(); err != nil {
        log.Fatalf("Failed to connect to database: %v", err)
    }

    // Initialize repositories
    todoRepo := repository.NewTodoRepository(database.GetDB())
    categoryRepo := repository.NewCategoryRepository(database.GetDB())

    // Initialize services
    todoService := services.NewTodoService(todoRepo)
    categoryService := services.NewCategoryService(categoryRepo)

    // Initialize handlers
    todoHandler := handlers.NewTodoHandler(todoService)
    categoryHandler := handlers.NewCategoryHandler(categoryService)

    // Setup Gin router
    router := setupRouter(todoHandler, categoryHandler)

    // Get port from environment or use default
    port := os.Getenv("PORT")
    if port == "" {
        port = "8080"
    }

    // Start server
    log.Printf("Server starting on port %s...", port)
    if err := router.Run(":" + port); err != nil {
        log.Fatalf("Failed to start server: %v", err)
    }
}

func setupRouter(todoHandler *handlers.TodoHandler, categoryHandler *handlers.CategoryHandler) *gin.Engine {
    router := gin.Default()

    // Middleware
    router.Use(middleware.CORSMiddleware())

    // Health check
    router.GET("/health", func(c *gin.Context) {
        c.JSON(200, gin.H{
            "status": "ok",
            "message": "Todo API is running",
        })
    })

    // API routes
    api := router.Group("/api")
    {
        // Todo routes
        todos := api.Group("/todos")
        {
            todos.GET("", todoHandler.GetAllTodos)
            todos.POST("", todoHandler.CreateTodo)
            todos.GET("/:id", todoHandler.GetTodo)
            todos.PUT("/:id", todoHandler.UpdateTodo)
            todos.DELETE("/:id", todoHandler.DeleteTodo)
            todos.PATCH("/:id/complete", todoHandler.ToggleComplete)
        }

        // Category routes
        categories := api.Group("/categories")
        {
            categories.GET("", categoryHandler.GetAllCategories)
            categories.POST("", categoryHandler.CreateCategory)
            categories.GET("/:id", categoryHandler.GetCategory)
            categories.PUT("/:id", categoryHandler.UpdateCategory)
            categories.DELETE("/:id", categoryHandler.DeleteCategory)
        }
    }

    return router
}