'use client';

import React, { useEffect } from 'react';
import { Modal, Form, Input, Select, DatePicker, Button, Space } from 'antd';
import { Todo, CreateTodoRequest, UpdateTodoRequest } from '@/types';
import { useCategories } from '@/context/CategoryContext';
import dayjs from 'dayjs';

const { TextArea } = Input;
const { Option } = Select;

interface TodoFormProps {
  open: boolean;
  todo?: Todo | null;
  onSubmit: (data: CreateTodoRequest | UpdateTodoRequest) => Promise<void>;
  onCancel: () => void;
}

export const TodoForm: React.FC<TodoFormProps> = ({
  open,
  todo,
  onSubmit,
  onCancel,
}) => {
  const [form] = Form.useForm();
  const { categories } = useCategories();
  const [loading, setLoading] = React.useState(false);

  useEffect(() => {
    if (open && todo) {
      form.setFieldsValue({
        title: todo.title,
        description: todo.description,
        category_id: todo.category_id,
        priority: todo.priority,
        due_date: todo.due_date ? dayjs(todo.due_date) : null,
      });
    } else if (open) {
      form.resetFields();
    }
  }, [open, todo, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      
      const data = {
        ...values,
        due_date: values.due_date ? values.due_date.toISOString() : undefined,
      };

      await onSubmit(data);
      form.resetFields();
    } catch (error) {
      console.error('Validation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title={todo ? 'Edit Todo' : 'Create New Todo'}
      open={open}
      onCancel={onCancel}
      footer={[
        <Button key="cancel" onClick={onCancel}>
          Cancel
        </Button>,
        <Button
          key="submit"
          type="primary"
          loading={loading}
          onClick={handleSubmit}
        >
          {todo ? 'Update' : 'Create'}
        </Button>,
      ]}
      width={600}
    >
      <Form
        form={form}
        layout="vertical"
        style={{ marginTop: 24 }}
      >
        <Form.Item
          name="title"
          label="Title"
          rules={[
            { required: true, message: 'Please input todo title!' },
            { min: 1, max: 255, message: 'Title must be between 1 and 255 characters' },
          ]}
        >
          <Input placeholder="Enter todo title" size="large" />
        </Form.Item>

        <Form.Item
          name="description"
          label="Description"
        >
          <TextArea
            rows={4}
            placeholder="Enter todo description (optional)"
          />
        </Form.Item>

        <Space style={{ width: '100%' }} size="large">
          <Form.Item
            name="category_id"
            label="Category"
            style={{ flex: 1, minWidth: 200 }}
          >
            <Select
              placeholder="Select category"
              allowClear
              size="large"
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
          </Form.Item>

          <Form.Item
            name="priority"
            label="Priority"
            style={{ flex: 1, minWidth: 150 }}
          >
            <Select placeholder="Select priority" allowClear size="large">
              <Option value="low">Low</Option>
              <Option value="medium">Medium</Option>
              <Option value="high">High</Option>
            </Select>
          </Form.Item>
        </Space>

        <Form.Item
          name="due_date"
          label="Due Date"
        >
          <DatePicker
            style={{ width: '100%' }}
            size="large"
            showTime
            format="YYYY-MM-DD HH:mm"
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};