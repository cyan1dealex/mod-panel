import { Link } from 'react-router-dom';

import styles from './PostCard.module.css';

const STATUS_LABELS = {
  pending: 'Pending',
  approved: 'Approved',
  rejected: 'Rejected',
};

export const PostCard = ({ post, status, reason, actions }) => {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div className={styles.meta}>
          <span>ID #{post.id}</span>
          <span>·</span>
          <span>Author #{post.userId}</span>
          {post.tags?.map((tag) => (
            <span key={tag} className={styles.tag}>
              #{tag}
            </span>
          ))}
        </div>

        <span className={`${styles.status} ${styles[status]}`}>
          {STATUS_LABELS[status]}
        </span>
      </div>

      <h3 className={styles.title}>
        <Link to={`/posts/${post.id}`} className={styles.titleLink}>
          {post.title}
        </Link>
      </h3>

      <p className={styles.body}>{post.body}</p>

      {status === 'rejected' && reason && (
        <div className={styles.rejectReason}>
          <strong>Reject reason:</strong> {reason}
        </div>
      )}

      <div className={styles.footer}>
        <span className={styles.views}>👁 {post.views} views</span>
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </article>
  );
};
