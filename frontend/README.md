# Todo App Frontend

A modern, responsive todo list application built with Next.js 16, TypeScript, and Ant Design.

## Features

- ✅ Create, read, update, and delete todos
- ✅ Category management with custom colors
- ✅ Advanced filtering (status, category, priority)
- ✅ Search functionality with debouncing
- ✅ Pagination support
- ✅ Priority levels (low, medium, high)
- ✅ Due date tracking with overdue indicators
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ React Context API for state management
- ✅ TypeScript for type safety
- ✅ Clean and intuitive UI with Ant Design

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **UI Library**: Ant Design 5
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Date Handling**: Day.js

## Prerequisites

- Node.js 18+ 
- npm or yarn
- Backend API running on `http://localhost:8080`

## Getting Started

### 1. Clone and Install
```bash
cd todo-app-frontend
npm install
```

### 2. Environment Setup

Create `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
npm start
```

## Project Structure
```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── TodoList/         # Main todo list component
│   ├── TodoItem/         # Individual todo item
│   ├── TodoForm/         # Create/Edit form
│   ├── CategoryManager/  # Category CRUD
│   ├── SearchBar/        # Search with debounce
│   ├── FilterPanel/      # Advanced filters
│   └── Layout/           # App layout
├── context/              # React Context API
│   ├── TodoContext.tsx   # Todo state management
│   └── CategoryContext.tsx # Category state management
├── services/             # API services
│   └── api.ts           # Axios API client
├── types/               # TypeScript types
│   └── index.ts         # Shared type definitions
└── utils/               # Utility functions
    └── helpers.ts       # Helper functions
```

## Key Features Explained

### State Management (Context API)

The app uses React Context API for global state management:

- **TodoContext**: Manages todos, pagination, filters, and CRUD operations
- **CategoryContext**: Manages categories and their CRUD operations

Both contexts provide:
- Centralized state
- API call handling
- Error handling with user feedback
- Loading states

### Responsive Design

The application is fully responsive with breakpoints for:
- **Mobile**: < 768px (Single column layout)
- **Tablet**: 768px - 1024px (Responsive grid)
- **Desktop**: > 1024px (Full sidebar layout)

### Search & Filtering

- **Search**: Debounced search (500ms) by todo title
- **Filters**:
  - Status (Active/Completed)
  - Category
  - Priority (Low/Medium/High)
- **Pagination**: 10, 20, or 50 items per page

### Component Highlights

#### TodoList
Main container component that:
- Fetches and displays todos
- Handles pagination
- Manages filters
- Coordinates all child components

#### TodoItem
Individual todo display with:
- Checkbox for completion
- Priority and category badges
- Due date with overdue indicator
- Edit and delete actions

#### TodoForm
Modal form for creating/editing todos:
- Form validation
- Category selection with color preview
- Priority selection
- Date picker for due dates

#### CategoryManager
Full category management:
- List all categories
- Create new categories
- Edit existing categories
- Delete categories (with confirmation)
- Color picker with preset colors

## API Integration

The app communicates with the backend API through `src/services/api.ts`:

### Endpoints Used
```
GET    /api/todos          - List todos with filters
POST   /api/todos          - Create new todo
GET    /api/todos/:id      - Get specific todo
PUT    /api/todos/:id      - Update todo
DELETE /api/todos/:id      - Delete todo
PATCH  /api/todos/:id/complete - Toggle completion

GET    /api/categories     - List categories
POST   /api/categories     - Create category
PUT    /api/categories/:id - Update category
DELETE /api/categories/:id - Delete category
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://localhost:8080/api` |

## Customization

### API URL

Change backend URL in `.env.local`:
```env
NEXT_PUBLIC_API_URL=https://your-api-url.com/api
```

## Best Practices Implemented

1. **TypeScript**: Full type safety throughout the application
2. **Component Composition**: Reusable, modular components
3. **Error Handling**: Proper error handling with user feedback
4. **Loading States**: Loading indicators for better UX
5. **Debouncing**: Search input debouncing for performance
6. **Responsive Design**: Mobile-first responsive design
7. **Accessibility**: Semantic HTML and ARIA labels
8. **Code Organization**: Clear folder structure and separation of concerns