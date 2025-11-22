'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Row,
  Col,
  Button,
  Space,
  Pagination,
  Empty,
  Spin,
  Typography,
  App,
} from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { TodoItem } from './TodoItem';
import { TodoForm } from './TodoForm';
import { SearchBar } from './SearchBar';
import { FilterPanel } from './FilterPanel';
import { CategoryManager } from './CategoryManager';
import { useTodos } from '@/context/TodoContext'; 
import { Todo, CreateTodoRequest, UpdateTodoRequest } from '@/types';

const { Title } = Typography;

export const TodoList: React.FC = () => {
  const {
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
  } = useTodos();
  const { modal } = App.useApp();

  const [formOpen, setFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  useEffect(() => {
  fetchTodos(filters);
}, [fetchTodos, filters]);

  const handleOpenForm = (todo?: Todo) => {
    if (todo) {
      setEditingTodo(todo);
    } else {
      setEditingTodo(null);
    }
    setFormOpen(true);
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingTodo(null);
  };

  const handleSubmit = async (data: CreateTodoRequest | UpdateTodoRequest) => {
    if (editingTodo) {
      await updateTodo(editingTodo.id, data as UpdateTodoRequest);
    } else {
      await createTodo(data as CreateTodoRequest);
    }
    handleCloseForm();
  };

  const handleDelete = (id: number) => {
    modal.confirm({
  title: 'Delete Todo',
  content: 'Are you sure?',
  onOk: () => deleteTodo(id),
});
  };

  const handleToggleComplete = async (id: number) => {
    await toggleTodoComplete(id);
  };

  const handleSearch = useCallback((search: string) => {
    setFilters({ ...filters, search, page: 1 });
  }, [setFilters]);

  const handleFilterChange = useCallback((newFilters: {
    category_id?: number;
    priority?: string;
    completed?: boolean;
  }) => {
    setFilters({ ...filters, ...newFilters, page: 1 });
  }, [filters, setFilters]);

  const handlePageChange = useCallback((page: number, pageSize: number) => {
    setFilters({ ...filters, page, limit: pageSize });
  }, [filters, setFilters]);

  return (
    <div style={{ padding: '24px', maxWidth: 1400, margin: '0 auto' }}>
      <Row gutter={24}>
        {/* Sidebar - Filters */}
        <Col xs={24} md={6}>
          <Space direction="vertical" style={{ width: '100%' }} size="large">
            <CategoryManager />
            <FilterPanel
              filters={{
                category_id: filters.category_id,
                priority: filters.priority,
                completed: filters.completed,
              }}
              onFilterChange={handleFilterChange}
            />
          </Space>
        </Col>

        {/* Main Content */}
        <Col xs={24} md={18}>
          <Space direction="vertical" style={{ width: '100%' }} size="large">
            {/* Header */}
            <div>
              <Title level={2}>My Todo List</Title>
              <Space style={{ width: '100%' }} size="middle">
                <SearchBar onSearch={handleSearch} />
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={() => handleOpenForm()}
                  size="large"
                >
                  New Todo
                </Button>
              </Space>
            </div>

            {/* Todo List */}
            {loading ? (
              <div style={{ textAlign: 'center', padding: '50px' }}>
                <Spin size="large" />
              </div>
            ) : todos.length === 0 ? (
              <Empty
                description="No todos found"
                style={{ padding: '50px' }}
              >
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={() => handleOpenForm()}
                >
                  Create your first todo
                </Button>
              </Empty>
            ) : (
              <>
                <div>
                  {todos.map((todo) => (
                    <TodoItem
                      key={todo.id}
                      todo={todo}
                      onToggleComplete={handleToggleComplete}
                      onEdit={handleOpenForm}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {pagination && pagination.total_pages > 1 && (
                  <div style={{ textAlign: 'center', marginTop: 24 }}>
                    <Pagination
                      current={pagination.current_page}
                      pageSize={pagination.per_page}
                      total={pagination.total}
                      onChange={handlePageChange}
                      showSizeChanger
                      showTotal={(total) => `Total ${total} todos`}
                      pageSizeOptions={['10', '20', '50']}
                    />
                  </div>
                )}
              </>
            )}
          </Space>
        </Col>
      </Row>

      {/* Todo Form Modal */}
      <TodoForm
        open={formOpen}
        todo={editingTodo}
        onSubmit={handleSubmit}
        onCancel={handleCloseForm}
      />
    </div>
  );
};