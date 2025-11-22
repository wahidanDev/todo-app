'use client';

import React from 'react';
import { Card, Select, Space, Button, Typography } from 'antd';
import { FilterOutlined, ClearOutlined } from '@ant-design/icons';
import { useCategories } from '@/context/CategoryContext';

const { Option } = Select;
const { Text } = Typography;

interface FilterPanelProps {
  onFilterChange: (filters: {
    category_id?: number;
    priority?: string;
    completed?: boolean;
  }) => void;
  filters: {
    category_id?: number;
    priority?: string;
    completed?: boolean;
  };
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  onFilterChange,
  filters,
}) => {
  const { categories } = useCategories();

  const handleCategoryChange = (value: number | undefined) => {
    onFilterChange({ ...filters, category_id: value });
  };

  const handlePriorityChange = (value: string | undefined) => {
    onFilterChange({ ...filters, priority: value });
  };

  const handleStatusChange = (value: boolean | undefined) => {
    onFilterChange({ ...filters, completed: value });
  };

  const handleClearFilters = () => {
    onFilterChange({
      category_id: undefined,
      priority: undefined,
      completed: undefined,
    });
  };

  const hasActiveFilters =
    filters.category_id !== undefined ||
    filters.priority !== undefined ||
    filters.completed !== undefined;

  return (
    <Card
      title={
        <Space>
          <FilterOutlined />
          <Text strong>Filters</Text>
        </Space>
      }
      extra={
        hasActiveFilters && (
          <Button
            type="link"
            icon={<ClearOutlined />}
            onClick={handleClearFilters}
          >
            Clear All
          </Button>
        )
      }
      style={{ marginBottom: 16 }}
    >
      <Space direction="vertical" style={{ width: '100%' }} size="middle">
        <div>
          <Text type="secondary" style={{ display: 'block', marginBottom: 8 }}>
            Status
          </Text>
          <Select
            style={{ width: '100%' }}
            placeholder="Filter by status"
            value={filters.completed}
            onChange={handleStatusChange}
            allowClear
          >
            <Option value={false}>Active</Option>
            <Option value={true}>Completed</Option>
          </Select>
        </div>

        <div>
          <Text type="secondary" style={{ display: 'block', marginBottom: 8 }}>
            Category
          </Text>
          <Select
            style={{ width: '100%' }}
            placeholder="Filter by category"
            value={filters.category_id}
            onChange={handleCategoryChange}
            allowClear
          >
            {categories.map((category) => (
              <Option key={category.id} value={category.id}>
                <Space>
                  <span
                    style={{
                      display: 'inline-block',
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      backgroundColor: category.color,
                    }}
                  />
                  {category.name}
                </Space>
              </Option>
            ))}
          </Select>
        </div>

        <div>
          <Text type="secondary" style={{ display: 'block', marginBottom: 8 }}>
            Priority
          </Text>
          <Select
            style={{ width: '100%' }}
            placeholder="Filter by priority"
            value={filters.priority}
            onChange={handlePriorityChange}
            allowClear
          >
            <Option value="low">Low</Option>
            <Option value="medium">Medium</Option>
            <Option value="high">High</Option>
          </Select>
        </div>
      </Space>
    </Card>
  );
};