'use client';

import React from 'react';
import { Layout, Typography, Space } from 'antd';
import { CheckSquareOutlined, GithubOutlined } from '@ant-design/icons';

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          background: '#fff',
          padding: '0 24px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          position: 'sticky',
          top: 0,
          zIndex: 1000,
        }}
      >
        <Space align="center">
          <CheckSquareOutlined style={{ fontSize: 28, color: '#1677ff' }} />
          <Title level={3} style={{ margin: 0 }}>
            Todo App
          </Title>
        </Space>
      </Header>

      <Content style={{ background: '#f5f5f5' }}>
        {children}
      </Content>

      <Footer style={{ textAlign: 'center', background: '#fff' }}>
        <Space direction="vertical" size="small">
          <Text type="secondary">
            Todo App © {new Date().getFullYear()} - Built with Next.js, Go, and PostgreSQL
          </Text>
          <Space>
            <a
              href="https://github.com/wahidanDev"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubOutlined style={{ fontSize: 20 }} />
            </a>
          </Space>
        </Space>
      </Footer>
    </Layout>
  );
};