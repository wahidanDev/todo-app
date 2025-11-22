import type { Metadata } from 'next';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider, App } from 'antd';
import { CategoryProvider } from '@/context/CategoryContext';
import { TodoProvider } from '@/context/TodoContext';
import { AppLayout } from '@/components/AppLayout';
import './globals.css';

export const metadata: Metadata = {
  title: 'Todo App - Manage Your Tasks',
  description: 'A full-stack todo application built with Next.js, Go, and PostgreSQL',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AntdRegistry>
          <ConfigProvider
            theme={{
              token: {
                colorPrimary: '#1677ff',
                borderRadius: 8,
              },
            }}
          >
            <App>
              <CategoryProvider>
                <TodoProvider>
                  <AppLayout>{children}</AppLayout>
                </TodoProvider>
              </CategoryProvider>
            </App>
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
