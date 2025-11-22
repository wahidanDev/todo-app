'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode, useRef } from 'react';
import { message } from 'antd';
import {
  Todo,
  CreateTodoRequest,
  UpdateTodoRequest,
  TodoFilters,
  Pagination,
} from '@/types';
import { apiService } from '@/services/api';

interface TodoContextType {
  todos: Todo[];
  loading: boolean;
  pagination: Pagination | null;
  filters: TodoFilters;
  fetchTodos: (newFilters?: TodoFilters) => Promise<void>;
  createTodo: (data: CreateTodoRequest) => Promise<Todo | null>;
  updateTodo: (id: number, data: UpdateTodoRequest) => Promise<Todo | null>;
  deleteTodo: (id: number) => Promise<boolean>;
  toggleTodoComplete: (id: number) => Promise<boolean>;
  setFilters: (filters: TodoFilters) => void;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const TodoProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [filters, setFiltersState] = useState<TodoFilters>({
    page: 1,
    limit: 10,
    search: '',
    sort_by: 'created_at',
    sort_order: 'DESC',
  });

  const filtersRef = useRef(filters);
  filtersRef.current = filters;

  const fetchTodos = useCallback(async (newFilters?: TodoFilters) => {
    setLoading(true);
    try {
      const filtersToUse = newFilters || filtersRef.current;
      const response = await apiService.getTodos(filtersToUse);
      setTodos(response.data);
      setPagination(response.pagination);
    } catch (error) {
      message.error('Failed to fetch todos');
      console.error('Fetch todos error:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const createTodo = async (data: CreateTodoRequest): Promise<Todo | null> => {
    try {
      const newTodo = await apiService.createTodo(data);
      message.success('Todo created successfully');
      await fetchTodos(); 
      return newTodo;
    } catch (error: unknown) {
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Failed to create todo';
      message.error(errorMessage);
      return null;
    }
  };

  const updateTodo = async (
    id: number,
    data: UpdateTodoRequest
  ): Promise<Todo | null> => {
    try {
      const updatedTodo = await apiService.updateTodo(id, data);
      setTodos((prev) =>
        prev.map((todo) => (todo.id === id ? updatedTodo : todo))
      );
      message.success('Todo updated successfully');
      return updatedTodo;
    } catch (error: unknown) {
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Failed to update todo';
      message.error(errorMessage);
      return null;
    }
  };

  const deleteTodo = async (id: number): Promise<boolean> => {
  try {
    await apiService.deleteTodo(id);

    setTodos((prev) => prev.filter((todo) => todo.id !== id));

    await fetchTodos();
    
    message.success('Todo deleted successfully');
    return true;
  } catch (error: unknown) {
    const errorMessage = error instanceof Error 
      ? error.message 
      : 'Failed to delete todo';
    message.error(errorMessage);
    return false;
  }
};

  const toggleTodoComplete = async (id: number): Promise<boolean> => {
    try {
      const updatedTodo = await apiService.toggleTodoComplete(id);
      setTodos((prev) =>
        prev.map((todo) => (todo.id === id ? updatedTodo : todo))
      );
      return true;
    } catch (error: unknown) {
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Failed to toggle todo';
      message.error(errorMessage);
      return false;
    }
  };

  const setFilters = useCallback((newFilters: TodoFilters) => {
    setFiltersState((prev) => ({ ...prev, ...newFilters }));
  }, []);

  return (
    <TodoContext.Provider
      value={{
        todos,
        loading,
        pagination,
        filters,
        fetchTodos,
        createTodo,
        updateTodo,
        deleteTodo,
        toggleTodoComplete,
        setFilters,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};

export const useTodos = (): TodoContextType => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
};