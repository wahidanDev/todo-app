'use client';

import React from 'react';
import { Card, Checkbox, Tag, Space, Button, Tooltip, Typography } from 'antd';
import {
  EditOutlined,
  DeleteOutlined,
  CalendarOutlined,
  FlagOutlined,
} from '@ant-design/icons';
import { Todo } from '@/types';
import { formatDate, getPriorityColor, getPriorityText, isOverdue } from '@/utils/helpers';

const { Text, Paragraph } = Typography;

interface TodoItemProps {
  todo: Todo;
  onToggleComplete: (id: number) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: number) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggleComplete,
  onEdit,
  onDelete,
}) => {
  const handleCheckboxChange = () => {
    onToggleComplete(todo.id);
  };

  const overdue = isOverdue(todo.due_date);

  return (
    <Card
      hoverable
      style={{
        marginBottom: 16,
        opacity: todo.completed ? 0.7 : 1,
      }}
      styles={{
        body: { padding: '16px' },
      }}
    >
      <Space direction="vertical" style={{ width: '100%' }} size="small">
        <Space style={{ width: '100%', justifyContent: 'space-between' }}>
          <Space>
            <Checkbox
              checked={todo.completed}
              onChange={handleCheckboxChange}
            />
            <Text
              strong
              delete={todo.completed}
              style={{ fontSize: '16px' }}
            >
              {todo.title}
            </Text>
          </Space>
          <Space>
            <Tooltip title="Edit">
              <Button
                type="text"
                icon={<EditOutlined />}
                onClick={() => onEdit(todo)}
              />
            </Tooltip>
            <Tooltip title="Delete">
              <Button
                type="text"
                danger
                icon={<DeleteOutlined />}
                onClick={() => onDelete(todo.id)}
              />
            </Tooltip>
          </Space>
        </Space>

        {todo.description && (
          <Paragraph
            style={{
              marginBottom: 8,
              marginLeft: 24,
              color: todo.completed ? '#999' : undefined,
            }}
            ellipsis={{ rows: 2, expandable: true }}
          >
            {todo.description}
          </Paragraph>
        )}

        <Space wrap style={{ marginLeft: 24 }}>
          {todo.category && (
            <Tag color={todo.category.color}>{todo.category.name}</Tag>
          )}
          
          {todo.priority && (
            <Tag
              icon={<FlagOutlined />}
              color={getPriorityColor(todo.priority)}
            >
              {getPriorityText(todo.priority)}
            </Tag>
          )}

          {todo.due_date && (
            <Tag
              icon={<CalendarOutlined />}
              color={overdue && !todo.completed ? 'error' : 'default'}
            >
              {formatDate(todo.due_date)}
              {overdue && !todo.completed && ' (Overdue)'}
            </Tag>
          )}
        </Space>
      </Space>
    </Card>
  );
};