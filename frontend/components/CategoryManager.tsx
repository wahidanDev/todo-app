'use client';

import React, { useState } from 'react';
import {
  Modal,
  Button,
  List,
  Space,
  Popconfirm,
  Input,
  Form,
  message,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  AppstoreOutlined,
} from '@ant-design/icons';
import { useCategories } from '@/context/CategoryContext';
import { Category, CreateCategoryRequest } from '@/types';

const PRESET_COLORS = [
  '#f5222d',
  '#fa541c',
  '#fa8c16',
  '#faad14',
  '#fadb14',
  '#a0d911',
  '#52c41a',
  '#13c2c2',
  '#1677ff',
  '#2f54eb',
  '#722ed1',
  '#eb2f96',
];

export const CategoryManager: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form] = Form.useForm();

  const { categories, createCategory, updateCategory, deleteCategory, loading } =
    useCategories();

  const handleOpenManager = () => {
    setOpen(true);
  };

  const handleCloseManager = () => {
    setOpen(false);
    setEditingCategory(null);
  };

  const handleOpenForm = (category?: Category) => {
    if (category) {
      setEditingCategory(category);
      form.setFieldsValue({
        name: category.name,
        color: category.color,
      });
    } else {
      setEditingCategory(null);
      form.resetFields();
      form.setFieldsValue({ color: PRESET_COLORS[0] });
    }
    setFormOpen(true);
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingCategory(null);
    form.resetFields();
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      if (editingCategory) {
        await updateCategory(editingCategory.id, values);
      } else {
        await createCategory(values as CreateCategoryRequest);
      }

      handleCloseForm();
    } catch (error) {
      console.error('Form validation failed:', error);
    }
  };

  const handleDelete = async (id: number) => {
    const success = await deleteCategory(id);
    if (success) {
      message.success('Category deleted successfully');
    }
  };

  return (
    <>
      <Button
        icon={<AppstoreOutlined />}
        onClick={handleOpenManager}
        size="large"
      >
        Manage Categories
      </Button>

      <Modal
        title="Manage Categories"
        open={open}
        onCancel={handleCloseManager}
        footer={[
          <Button key="close" onClick={handleCloseManager}>
            Close
          </Button>,
        ]}
        width={600}
      >
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => handleOpenForm()}
          style={{ marginBottom: 16 }}
        >
          Add Category
        </Button>

        <List
          loading={loading}
          dataSource={categories}
          renderItem={(category) => (
            <List.Item
              actions={[
                <Button
                  key="edit"
                  type="text"
                  icon={<EditOutlined />}
                  onClick={() => handleOpenForm(category)}
                />,
                <Popconfirm
                  key="delete"
                  title="Delete Category"
                  description="Are you sure you want to delete this category?"
                  onConfirm={() => handleDelete(category.id)}
                  okText="Yes"
                  cancelText="No"
                >
                  <Button type="text" danger icon={<DeleteOutlined />} />
                </Popconfirm>,
              ]}
            >
              <Space>
                <span
                  style={{
                    display: 'inline-block',
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    backgroundColor: category.color,
                  }}
                />
                <span style={{ fontSize: 16 }}>{category.name}</span>
              </Space>
            </List.Item>
          )}
        />
      </Modal>

      <Modal
        title={editingCategory ? 'Edit Category' : 'Create Category'}
        open={formOpen}
        onCancel={handleCloseForm}
        onOk={handleSubmit}
        okText={editingCategory ? 'Update' : 'Create'}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 24 }}>
          <Form.Item
            name="name"
            label="Category Name"
            rules={[
              { required: true, message: 'Please input category name!' },
              { min: 1, max: 100, message: 'Name must be between 1 and 100 characters' },
            ]}
          >
            <Input placeholder="Enter category name" size="large" />
          </Form.Item>

          <Form.Item
            name="color"
            label="Color"
            rules={[{ required: true, message: 'Please select a color!' }]}
          >
            <Space wrap>
              {PRESET_COLORS.map((color) => (
                <div
                  key={color}
                  onClick={() => form.setFieldsValue({ color })}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    backgroundColor: color,
                    cursor: 'pointer',
                    border:
                      form.getFieldValue('color') === color
                        ? '3px solid #000'
                        : '2px solid #d9d9d9',
                  }}
                />
              ))}
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};