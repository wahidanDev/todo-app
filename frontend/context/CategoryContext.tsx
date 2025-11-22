'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { message } from 'antd';
import { Category, CreateCategoryRequest, UpdateCategoryRequest } from '@/types';
import { apiService } from '@/services/api';

interface CategoryContextType {
  categories: Category[];
  loading: boolean;
  fetchCategories: () => Promise<void>;
  createCategory: (data: CreateCategoryRequest) => Promise<Category | null>;
  updateCategory: (id: number, data: UpdateCategoryRequest) => Promise<Category | null>;
  deleteCategory: (id: number) => Promise<boolean>;
}

const CategoryContext = createContext<CategoryContextType | undefined>(undefined);

export const CategoryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const data = await apiService.getCategories();
      setCategories(data);
    } catch (error) {
      message.error('Failed to fetch categories');
      console.error('Fetch categories error:', error);
    } finally {
      setLoading(false);
    }
  };

  const createCategory = async (data: CreateCategoryRequest): Promise<Category | null> => {
    try {
      const newCategory = await apiService.createCategory(data);
      setCategories((prev) => [...prev, newCategory]);
      message.success('Category created successfully');
      return newCategory;
    } catch (error: unknown) {
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Failed to create category';
      message.error(errorMessage);
      return null;
    }
  };

  const updateCategory = async (
    id: number,
    data: UpdateCategoryRequest
  ): Promise<Category | null> => {
    try {
      const updatedCategory = await apiService.updateCategory(id, data);
      setCategories((prev) =>
        prev.map((cat) => (cat.id === id ? updatedCategory : cat))
      );
      message.success('Category updated successfully');
      return updatedCategory;
    } catch (error: unknown) {
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Failed to update category';
      message.error(errorMessage);
      return null;
    }
  };

  const deleteCategory = async (id: number): Promise<boolean> => {
    try {
      await apiService.deleteCategory(id);
      setCategories((prev) => prev.filter((cat) => cat.id !== id));
      message.success('Category deleted successfully');
      return true;
    } catch (error: unknown) {
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Failed to delete category';
      message.error(errorMessage);
      return false;
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <CategoryContext.Provider
      value={{
        categories,
        loading,
        fetchCategories,
        createCategory,
        updateCategory,
        deleteCategory,
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategories = (): CategoryContextType => {
  const context = useContext(CategoryContext);
  if (!context) {
    throw new Error('useCategories must be used within a CategoryProvider');
  }
  return context;
};