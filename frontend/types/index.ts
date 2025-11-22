export interface Category {
  id: number;
  name: string;
  color: string;
  created_at: string;
}

export interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  category_id?: number;
  category?: Category;
  priority: 'low' | 'medium' | 'high';
  due_date?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateTodoRequest {
  title: string;
  description?: string;
  category_id?: number;
  priority?: 'low' | 'medium' | 'high';
  due_date?: string;
}

export interface UpdateTodoRequest {
  title?: string;
  description?: string;
  completed?: boolean;
  category_id?: number;
  priority?: 'low' | 'medium' | 'high';
  due_date?: string;
}

export interface CreateCategoryRequest {
  name: string;
  color: string;
}

export interface UpdateCategoryRequest {
  name?: string;
  color?: string;
}

export interface Pagination {
  current_page: number;
  per_page: number;
  total: number;
  total_pages: number;
}

export interface TodosResponse {
  data: Todo[];
  pagination: Pagination;
}

export interface TodoFilters {
  page?: number;
  limit?: number;
  search?: string;
  category_id?: number;
  priority?: string;
  completed?: boolean;
  sort_by?: string;
  sort_order?: 'ASC' | 'DESC';
}