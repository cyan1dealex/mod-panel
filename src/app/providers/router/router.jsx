import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '@/app/layout/Layout';
import { DashboardPage } from '@/pages/dashboard';
import { QueuePage } from '@/pages/queue';
import { PostDetailPage } from '@/pages/post-detail';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'posts', element: <QueuePage /> },
      { path: 'posts/:id', element: <PostDetailPage /> },
    ],
  },
]);
