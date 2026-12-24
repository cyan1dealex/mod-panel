import { useSelector } from 'react-redux';
import { mockPosts } from '@/entities/post';

export const DashboardPage = () => {
  const statuses = useSelector((state) => state.moderation.statuses);

  const total = mockPosts.length;

  const approved = Object.values(statuses).filter(
    (s) => s === 'approved',
  ).length;

  const rejected = Object.values(statuses).filter(
    (s) => s === 'rejected',
  ).length;
  
  const pending = total - approved - rejected;

  return (
    <div>
      <h1>Dashboard</h1>

      <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
        <div>
          <h3>Total posts</h3>
          <p>{total}</p>
        </div>
        <div>
          <h3>Pending</h3>
          <p>{pending}</p>
        </div>
        <div>
          <h3>Approved</h3>
          <p>{approved}</p>
        </div>
        <div>
          <h3>Rejected</h3>
          <p>{rejected}</p>
        </div>
      </div>
    </div>
  );
};
