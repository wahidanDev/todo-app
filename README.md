# Required Technical Questions
Link github: https://github.com/wahidanDev/todo-app

## Database Design Questions
1. What database tables did you create and why?
- Categories Table:
Stores todo categories (Work, Personal, Shopping)
Has: id, name (unique), color, created_at
Purpose: Organize todos by type, avoid data duplication

- Todos Table:
Main table for todo items
Has: id, title, description, completed, category_id, priority, due_date, timestamps
Purpose: Store all todo information

- Relationship:
One-to-Many (1:N) - one category can have many todos
Foreign key: category_id references categories(id)
ON DELETE SET NULL - if category deleted, todos remain but lose category link

- Why This Structure?
Normalization prevents data redundancy
Easy to update categories without touching todos
Foreign keys ensure data consistency
Scalable for adding more features

2. How did you handle pagination and filtering in the database?
- Filtering:
Dynamic WHERE clauses based on user filters
Search: case-insensitive LIKE query on title
Category/Priority/Status: exact match filters
All filters can be combined

- Pagination:
Offset-based: LIMIT X OFFSET Y
Formula: offset = (page - 1) * limit
COUNT query first to get total records
Returns pagination metadata (current_page, total, total_pages)

- Why Offset-Based?
Simple implementation
Users can jump to any page
Shows "Page X of Y"
Good enough for moderate data sizes

- Indexes Added:
idx_todos_completed - for status filtering
idx_todos_category_id - for category filtering and JOINs
idx_todos_priority - for priority filtering
idx_todos_created_at - for sorting (DESC)

- Why These Indexes?
Dramatically speed up WHERE clauses and ORDER BY
Convert full table scans to fast index lookups
Frequently queried columns benefit most
Trade-off: slower writes, more storage, but worth it for read-heavy app

## Technical Decision Questions
1. How did you implement responsive design?
- Breakpoints:
< 768px: Mobile - single column, drawer for filters
768-1024px: Tablet - two column grid
> 1024px: Desktop - fixed sidebar layout

- Mobile Adaptations:
Single column layout
Filters in drawer (slide-in menu)
Full-width buttons
Simple pagination (prev/next only)
Vertical spacing

- Desktop Features:
Fixed sidebar (25%) + content (75%)
Full pagination with page numbers
Horizontal button layouts
More generous spacing

- Ant Design Components Used:
Grid System (Row/Col) with responsive breakpoints
Space component for adaptive spacing
Drawer for mobile menus
Responsive utilities in CSS

2. How did you structure your React components?
- Hierarchy:
App Layout
  ├─ Providers (Context API)
  ├─ TodoList (Container - smart component)
  │   ├─ CategoryManager
  │   ├─ FilterPanel
  │   ├─ SearchBar
  │   ├─ TodoForm (modal)
  │   ├─ TodoItem (Presentation - dumb component)
  │   └─ Pagination

- State Management:
Global State (Context): todos data, loading, pagination, filters, CRUD methods
Local State (Component): modal open/close, form state, editing state

- Why Context API?
Avoids prop drilling
Single source of truth
All components access data directly
Good enough for this app size

3. What backend architecture did you choose and why?
Layered Architecture (3 layers):
- Handler Layer (HTTP):
Parse requests, validate input
Call service methods
Return HTTP responses with status codes

- Service Layer (Business Logic):
Business rules and validation
Data transformation
Orchestration

- Repository Layer (Data Access):
Database queries only
GORM operations
No business logic

- Why This Architecture?
Separation of concerns - each layer has one job
Testable - can mock each layer
Maintainable - changes isolated to layers
Scalable - easy to add caching, change DB, etc.

- Error Handling:
Handler: Converts to HTTP status codes (400, 404, 500)
Service: User-friendly error messages
Repository: Raw errors bubble up
Never expose internal errors to client

4. How did you handle data validation?
Multi-Layer Validation:
- Frontend (Ant Design Form):
Instant feedback
Required fields, length limits
Better UX, prevents bad API calls
Can be bypassed!

- Backend (Struct Tags):
binding:"required,min=1,max=255"
Gin auto-validates
Security layer - cannot bypass

- Service Layer:
Business rules (category exists, date in future)
Complex validation
Data sanitization

- Database Constraints:
NOT NULL, UNIQUE, CHECK, FOREIGN KEY
Final safeguard
Ensures consistency

- Validation Rules:
Title: required, 1-255 chars
Priority: enum (low/medium/high)
Category: must exist if provided
Color: hex format (#RRGGBB)

- Why Multiple Layers?
Defense in depth
Frontend = UX, Backend = Security, Database = Consistency
Frontend can be bypassed with curl/Postman
Backend validation is mandatory

## Testing & Quality Questions
1. What did you choose to unit test and why?
- Service Layer (Priority: Highest):
All CRUD operations
Business logic validation
Error handling scenarios
Uses mocked repository

- What Was Tested:
Success cases (happy path)
Error cases (not found, invalid input)
Edge cases (empty strings, max length, invalid IDs)
Boundary conditions (page beyond limit)
Filter combinations

- Test Structure:
AAA Pattern (Arrange, Act, Assert)
Table-driven tests for multiple scenarios
Mock verification with testify

2. If you had more time, what would you improve or add?
○ What technical debt would you address?
Authentication & Authorization - JWT, user ownership of todos
Better Error Messages - error codes, structured errors
Database Transactions - for bulk operations
○ What features would you add?
Subtasks - break todos into smaller steps
Collaboration - share todos with other users
Analytics Dashboard - completion stats, trends

