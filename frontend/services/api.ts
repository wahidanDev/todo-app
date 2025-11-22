import axios, { AxiosInstance } from 'axios';
import {
  Todo,
  TodosResponse,
  CreateTodoRequest,
  UpdateTodoRequest,
  Category,
  CreateCategoryRequest,
  UpdateCategoryRequest,
  TodoFilters,
} from '@/types';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.api.interceptors.request.use(
      (config) => {
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  // Todo Methods
  async getTodos(filters?: TodoFilters): Promise<TodosResponse> {
    const params = new URLSearchParams();
    
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.search) params.append('search', filters.search);
    if (filters?.category_id) params.append('category_id', filters.category_id.toString());
    if (filters?.priority) params.append('priority', filters.priority);
    if (filters?.completed !== undefined) params.append('completed', filters.completed.toString());
    if (filters?.sort_by) params.append('sort_by', filters.sort_by);
    if (filters?.sort_order) params.append('sort_order', filters.sort_order);

    const response = await this.api.get<TodosResponse>(`/todos?${params.toString()}`);
    return response.data;
  }

  async getTodoById(id: number): Promise<Todo> {
    const response = await this.api.get<Todo>(`/todos/${id}`);
    return response.data;
  }

  async createTodo(data: CreateTodoRequest): Promise<Todo> {
    const response = await this.api.post<Todo>('/todos', data);
    return response.data;
  }

  async updateTodo(id: number, data: UpdateTodoRequest): Promise<Todo> {
    const response = await this.api.put<Todo>(`/todos/${id}`, data);
    return response.data;
  }

  async deleteTodo(id: number): Promise<void> {
    await this.api.delete(`/todos/${id}`);
  }

  async toggleTodoComplete(id: number): Promise<Todo> {
    const response = await this.api.patch<Todo>(`/todos/${id}/complete`);
    return response.data;
  }

  async getCategories(): Promise<Category[]> {
    const response = await this.api.get<Category[]>('/categories');
    return response.data;
  }

  async getCategoryById(id: number): Promise<Category> {
    const response = await this.api.get<Category>(`/categories/${id}`);
    return response.data;
  }

  async createCategory(data: CreateCategoryRequest): Promise<Category> {
    const response = await this.api.post<Category>('/categories', data);
    return response.data;
  }

  async updateCategory(id: number, data: UpdateCategoryRequest): Promise<Category> {
    const response = await this.api.put<Category>(`/categories/${id}`, data);
    return response.data;
  }

  async deleteCategory(id: number): Promise<void> {
    await this.api.delete(`/categories/${id}`);
  }
}

export const apiService = new ApiService();