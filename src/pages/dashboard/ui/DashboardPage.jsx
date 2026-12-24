import { useSelector } from 'react-redux';
import { mockPosts } from '@/entities/post';
import styles from './DashboardPage.module.css';

export const DashboardPage = () => {
  const statuses = useSelector((state) => state.moderation.statuses);

  const total = mockPosts.length;
  const approved = Object.values(statuses).filter((s) => s === 'approved').length;
  const rejected = Object.values(statuses).filter((s) => s === 'rejected').length;
  const pending = total - approved - rejected;

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.title}>Dashboard</h1>

      <div className={styles.grid}>
        <div className={styles.card}>
          <span className={styles.label}>Total posts</span>
          <span className={styles.value}>{total}</span>
        </div>

        <div className={`${styles.card} ${styles.pending}`}>
          <span className={styles.label}>Pending</span>
          <span className={styles.value}>{pending}</span>
        </div>

        <div className={`${styles.card} ${styles.approved}`}>
          <span className={styles.label}>Approved</span>
          <span className={styles.value}>{approved}</span>
        </div>

        <div className={`${styles.card} ${styles.rejected}`}>
          <span className={styles.label}>Rejected</span>
          <span className={styles.value}>{rejected}</span>
        </div>
      </div>
    </div>
  );
};