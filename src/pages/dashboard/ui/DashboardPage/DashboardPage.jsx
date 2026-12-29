import { useSelector } from 'react-redux';
import { useGetPostsQuery } from '@/entities/post';
import { StatCard } from '../StatCard/StatCard';
import { StatCardSkeleton } from '../StatCardSkeleton/StatCardSkeleton';
import styles from './DashboardPage.module.css';

const STAT_CARDS = [
  { key: 'total', label: 'Total posts' },
  { key: 'pending', label: 'Pending' },
  { key: 'approved', label: 'Approved' },
  { key: 'rejected', label: 'Rejected' },
];

export const DashboardPage = () => {
  const statuses = useSelector((state) => state.moderation.statuses);
  const { data, isLoading, isError, error } = useGetPostsQuery({
    limit: 50,
    skip: 0,
  });

  if (isLoading) {
    return (
      <div className={styles.dashboard}>
        <h1 className={styles.title}>Dashboard</h1>
        <div
          className={styles.grid}
          role="status"
          aria-label="Loading dashboard stats"
        >
          {STAT_CARDS.map(({ key }) => (
            <StatCardSkeleton key={key} />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className={styles.dashboard}>
        <h1 className={styles.title}>Dashboard</h1>
        <p>Failed to load stats ({error?.status ?? 'network error'}).</p>
      </div>
    );
  }

  const posts = data?.posts ?? [];

  const counts = { total: posts.length };
  posts.forEach((post) => {
    const status = statuses[post.id] ?? 'pending';
    counts[status] = (counts[status] ?? 0) + 1;
  });

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.title}>Dashboard</h1>

      <div className={styles.grid}>
        {STAT_CARDS.map(({ key, label }) => (
          <StatCard
            key={key}
            label={label}
            value={counts[key] ?? 0}
            variant={key}
          />
        ))}
      </div>
    </div>
  );
};
