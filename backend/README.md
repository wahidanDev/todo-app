# Todo List Backend API

A RESTful API service for a full-stack todo list application built with Go, Gin framework, GORM, and PostgreSQL.

## Features

- ✅ Complete CRUD operations for todos
- ✅ Category management
- ✅ Advanced filtering (by status, category, priority)
- ✅ Pagination and search functionality
- ✅ RESTful API design
- ✅ PostgreSQL database with GORM
- ✅ Docker containerization
- ✅ Comprehensive unit tests
- ✅ Clean architecture (Repository + Service layers)

## Tech Stack

- **Language**: Go 1.23+
- **Framework**: Gin
- **ORM**: GORM
- **Database**: PostgreSQL 15
- **Containerization**: Docker & Docker Compose
- **Testing**: Testify

## Project Structure
```
todo-app-backend/
├── cmd/
│   └── server/
│       └── main.go              # Application entry point
├── internal/
│   ├── models/                  # Data models and DTOs
│   ├── handlers/                # HTTP handlers
│   ├── services/                # Business logic
│   ├── repository/              # Database operations
│   ├── middleware/              # Middleware (CORS, etc.)
│   └── database/                # Database connection
├── migrations/                  # SQL migration files
├── tests/                       # Unit tests
├── docker-compose.yml           # Docker Compose configuration
├── Dockerfile                   # Docker image definition
├── Makefile                     # Build automation
└── README.md                    # This file
```

## Prerequisites

- Go 1.23 or higher
- PostgreSQL 15 or higher
- Docker & Docker Compose (optional, for containerized setup)
- Make (optional, for using Makefile commands)

## Getting Started

### Option 1: Running with Docker (Recommended)

1. **Clone the repository**
```bash
   git clone <repository-url>
   cd backend
```

2. **Start the application with Docker Compose**
```bash
   make docker-up
   # or
   docker-compose up -d
```

3. **The API will be available at**: `http://localhost:8080`

4. **Check health status**
```bash
   curl http://localhost:8080/health
```

5. **View logs**
```bash
   make docker-logs
   # or
   docker-compose logs -f
```

6. **Stop the application**
```bash
   make docker-down
   # or
   docker-compose down
```

### Option 2: Running Locally

1. **Clone the repository**
```bash
   git clone <repository-url>
   cd backend
```

2. **Install dependencies**
```bash
   go mod download
```

3. **Setup PostgreSQL database**
```bash
   # Create database
   createdb -U postgres todoapp
   
   # Or using psql
   psql -U postgres
   CREATE DATABASE todoapp;
   \q
```

4. **Create `.env` file**
```bash
   cp .env.example .env
```
   
   Edit `.env` with your database credentials:
```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=todouser
   DB_PASSWORD=todopass
   DB_NAME=todoapp
   PORT=8080
   GIN_MODE=debug
```

5. **Run database migrations**
```bash
   make migrate-up
   # or manually
   psql -U postgres -d todoapp -f migrations/001_create_categories.up.sql
   psql -U postgres -d todoapp -f migrations/002_create_todos.up.sql
```

6. **Run the application**
```bash
   make run
   # or
   go run cmd/server/main.go
```

7. **The API will be available at**: `http://localhost:8080`

## API Documentation

### Base URL
```
http://localhost:8080/api
```

### Endpoints

#### Health Check
```http
GET /health
```

#### Todos

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos (with pagination & filters) |
| POST | `/api/todos` | Create a new todo |
| GET | `/api/todos/:id` | Get a specific todo |
| PUT | `/api/todos/:id` | Update a todo |
| DELETE | `/api/todos/:id` | Delete a todo |
| PATCH | `/api/todos/:id/complete` | Toggle todo completion status |

#### Categories

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | Get all categories |
| POST | `/api/categories` | Create a new category |
| GET | `/api/categories/:id` | Get a specific category |
| PUT | `/api/categories/:id` | Update a category |
| DELETE | `/api/categories/:id` | Delete a category |

### Request/Response Examples

#### Create Todo
```bash
curl -X POST http://localhost:8080/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete coding challenge",
    "description": "Build a full-stack todo application",
    "category_id": 1,
    "priority": "high",
    "due_date": "2024-12-31T23:59:59Z"
  }'
```

Response:
```json
{
  "id": 1,
  "title": "Complete coding challenge",
  "description": "Build a full-stack todo application",
  "completed": false,
  "category_id": 1,
  "category": {
    "id": 1,
    "name": "Work",
    "color": "#3B82F6",
    "created_at": "2024-07-31T10:00:00Z"
  },
  "priority": "high",
  "due_date": "2024-12-31T23:59:59Z",
  "created_at": "2024-07-31T10:00:00Z",
  "updated_at": "2024-07-31T10:00:00Z"
}
```

#### Get All Todos with Filters
```bash
curl "http://localhost:8080/api/todos?page=1&limit=10&search=coding&category_id=1&priority=high&completed=false&sort_by=created_at&sort_order=DESC"
```

Response:
```json
{
  "data": [
    {
      "id": 1,
      "title": "Complete coding challenge",
      "description": "Build a full-stack todo application",
      "completed": false,
      "category": {
        "id": 1,
        "name": "Work",
        "color": "#3B82F6"
      },
      "priority": "high",
      "created_at": "2024-07-31T10:00:00Z",
      "updated_at": "2024-07-31T10:00:00Z"
    }
  ],
  "pagination": {
    "current_page": 1,
    "per_page": 10,
    "total": 1,
    "total_pages": 1
  }
}
```

#### Create Category
```bash
curl -X POST http://localhost:8080/api/categories \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Work",
    "color": "#3B82F6"
  }'
```

#### Update Todo
```bash
curl -X PUT http://localhost:8080/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated title",
    "completed": true
  }'
```

#### Toggle Completion
```bash
curl -X PATCH http://localhost:8080/api/todos/1/complete
```

#### Delete Todo
```bash
curl -X DELETE http://localhost:8080/api/todos/1
```

## Testing

### Run all tests
```bash
make test
# or
go test -v ./tests/...
```

### Run tests with coverage
```bash
make test-coverage
# This will generate coverage.html
```

### Test Coverage
The project includes comprehensive unit tests for:
- Todo service operations
- Category service operations
- Todo handler
- Category handler
- Repository layer (mocked)
- Business logic validation

Current test coverage: **~85%**

## Database Schema

### Categories Table
```sql
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    color VARCHAR(7) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Todos Table
```sql
CREATE TABLE todos (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
    priority VARCHAR(10) CHECK (priority IN ('low', 'medium', 'high')),
    due_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Makefile Commands
```bash
make help              # Show available commands
make build             # Build the application
make run               # Run locally
make test              # Run tests
make test-coverage     # Run tests with coverage report
make docker-up         # Start with Docker
make docker-down       # Stop Docker containers
make docker-logs       # View Docker logs
make migrate-up        # Run migrations
make migrate-down      # Rollback migrations
make clean             # Clean build artifacts
```

## Technical Decisions

### Architecture Pattern
- **Repository Pattern**: Separates data access logic from business logic
- **Service Layer**: Contains business logic and validation
- **Handler Layer**: Manages HTTP requests/responses
- **Clean Architecture**: Ensures testability and maintainability

### Why Gin Framework?
- High performance and low memory footprint
- Excellent routing capabilities
- Built-in middleware support
- Great documentation and community

### Why GORM?
- Developer-friendly ORM with intuitive API
- Automatic migrations support
- Association handling
- Good performance with proper usage

## Production Considerations

### Environment Variables
For production, set:
```env
GIN_MODE=release
DB_HOST=<production-db-host>
DB_PASSWORD=<strong-password>
```

## Troubleshooting

### Database Connection Issues
```bash
# Check if PostgreSQL is running
docker ps

# Check database logs
docker-compose logs postgres

# Connect to database manually
psql -h localhost -U todouser -d todoapp
```

### Port Already in Use
```bash
# Change PORT in .env file
PORT=8081

# Or kill the process using port 8080
lsof -ti:8080 | xargs kill -9
```

### Migration Issues
```bash
# Rollback migrations
make migrate-down

# Re-run migrations
make migrate-up
```
