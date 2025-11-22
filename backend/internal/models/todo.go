package models

import "time"

type Todo struct {
    ID          uint       `gorm:"primaryKey" json:"id"`
    Title       string     `gorm:"not null;size:255" json:"title" binding:"required,min=1,max=255"`
    Description string     `gorm:"type:text" json:"description"`
    Completed   bool       `gorm:"default:false" json:"completed"`
    CategoryID  *uint      `json:"category_id"`
    Category    *Category  `gorm:"foreignKey:CategoryID" json:"category,omitempty"`
    Priority    string     `gorm:"type:varchar(10)" json:"priority" binding:"omitempty,oneof=low medium high"`
    DueDate     *time.Time `json:"due_date"`
    CreatedAt   time.Time  `json:"created_at"`
    UpdatedAt   time.Time  `json:"updated_at"`
}

type CreateTodoRequest struct {
    Title       string     `json:"title" binding:"required,min=1,max=255"`
    Description string     `json:"description"`
    CategoryID  *uint      `json:"category_id"`
    Priority    string     `json:"priority" binding:"omitempty,oneof=low medium high"`
    DueDate     *time.Time `json:"due_date"`
}

type UpdateTodoRequest struct {
    Title       string     `json:"title" binding:"omitempty,min=1,max=255"`
    Description string     `json:"description"`
    Completed   *bool      `json:"completed"`
    CategoryID  *uint      `json:"category_id"`
    Priority    string     `json:"priority" binding:"omitempty,oneof=low medium high"`
    DueDate     *time.Time `json:"due_date"`
}

type TodoFilters struct {
    Search     string
    CategoryID *uint
    Priority   string
    Completed  *bool
    Page       int
    Limit      int
    SortBy     string
    SortOrder  string
}

type PaginatedResponse struct {
    Data       interface{} `json:"data"`
    Pagination Pagination  `json:"pagination"`
}

type Pagination struct {
    CurrentPage int   `json:"current_page"`
    PerPage     int   `json:"per_page"`
    Total       int64 `json:"total"`
    TotalPages  int   `json:"total_pages"`
}