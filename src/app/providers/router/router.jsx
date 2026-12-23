import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '@/app/layout/Layout';
import { DashboardPage } from '@/pages/dashboard';
import { PostsPage } from '@/pages/posts';
import { PostDetailPage } from '@/pages/post-detail';
import { NotFoundPage } from '@/pages/not-found';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'posts', element: <PostsPage /> },
      { path: 'posts/:id', element: <PostDetailPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
