package models

import "time"

type Category struct {
    ID        uint      `gorm:"primaryKey" json:"id"`
    Name      string    `gorm:"unique;not null;size:100" json:"name" binding:"required,min=1,max=100"`
    Color     string    `gorm:"not null;size:7" json:"color" binding:"required,len=7"`
    CreatedAt time.Time `json:"created_at"`
}

type CreateCategoryRequest struct {
    Name  string `json:"name" binding:"required,min=1,max=100"`
    Color string `json:"color" binding:"required,len=7"`
}

type UpdateCategoryRequest struct {
    Name  string `json:"name" binding:"omitempty,min=1,max=100"`
    Color string `json:"color" binding:"omitempty,len=7"`
}