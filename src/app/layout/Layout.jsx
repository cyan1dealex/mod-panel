import { Header } from '@/widgets/Header';
import { Sidebar } from '@/widgets/Sidebar';
import { Outlet } from 'react-router-dom';

import styles from './Layout.module.css';

export const Layout = () => {
  return (
    <div className={styles.layout}>
      <Header />
      <Sidebar />
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
};
