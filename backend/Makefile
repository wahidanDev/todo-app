.PHONY: help build run test clean docker-up docker-down migrate-up migrate-down

# Variables
APP_NAME=todo-backend
DOCKER_COMPOSE=docker-compose

help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Available targets:'
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-15s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

build: ## Build the application
	@echo "Building $(APP_NAME)..."
	@go build -o bin/$(APP_NAME) cmd/server/main.go

run: ## Run the application locally
	@echo "Running $(APP_NAME)..."
	@go run cmd/server/main.go

test: ## Run tests
	@echo "Running tests..."
	@go test -v ./tests/... -cover


test-coverage: ## Run tests with coverage
	@echo "Running tests with coverage..."
	@go test -v ./tests/... -coverprofile=coverage.out
	@go tool cover -html=coverage.out -o coverage.html
	@echo "Coverage report generated: coverage.html"

clean: ## Clean build artifacts
	@echo "Cleaning..."
	@rm -rf bin/
	@rm -f coverage.out coverage.html

docker-build: ## Build Docker image
	@echo "Building Docker image..."
	@docker build -t $(APP_NAME):latest .

docker-up: ## Start Docker containers
	@echo "Starting Docker containers..."
	@$(DOCKER_COMPOSE) up -d

docker-down: ## Stop Docker containers
	@echo "Stopping Docker containers..."
	@$(DOCKER_COMPOSE) down

docker-logs: ## Show Docker logs
	@$(DOCKER_COMPOSE) logs -f

docker-restart: docker-down docker-up ## Restart Docker containers

migrate-up: ## Run database migrations up
	@echo "Running migrations up..."
	@psql -h localhost -U todouser -d todoapp -f migrations/001_create_categories.up.sql
	@psql -h localhost -U todouser -d todoapp -f migrations/002_create_todos.up.sql

migrate-down: ## Run database migrations down
	@echo "Running migrations down..."
	@psql -h localhost -U todouser -d todoapp -f migrations/002_create_todos.down.sql
	@psql -h localhost -U todouser -d todoapp -f migrations/001_create_categories.down.sql

deps: ## Install dependencies
	@echo "Installing dependencies..."
	@go mod download
	@go mod tidy

lint: ## Run linter
	@echo "Running linter..."
	@golangci-lint run

dev: ## Run in development mode with hot reload (requires air)
	@echo "Running in development mode..."
	@air

install-tools: ## Install development tools
	@echo "Installing development tools..."
	@go install github.com/cosmtrek/air@latest
	@go install github.com/golangci/golangci-lint/cmd/golangci-lint@latest