import {
  PostCard,
  mockPosts,
  approvePost,
  rejectPost,
  resetPostStatus,
} from '@/entities/post';

import styles from './PostsPage.module.css';
import { useDispatch, useSelector } from 'react-redux';

export const PostsPage = () => {
  const dispatch = useDispatch();

  const statuses = useSelector((state) => state.moderation.statuses);
  const reasons = useSelector((state) => state.moderation.reasons);

  return (
    <div className={styles.postsPage}>
      <h1 className={styles.title}>Moderation queue</h1>

      <div className={styles.postsList}>
        {mockPosts.map((post) => {
          const status = statuses[post.id] ?? 'pending';
          const reason = reasons[post.id];

          return (
            <div key={post.id} style={{ marginBottom: '20px' }}>
              <PostCard post={post} status={status} />

              {reason && <p>Reject reason: {reason}</p>}

              <div className={styles.nav}>
                <button
                  className={`${styles.btn} ${styles.approve} ${status === 'approved' ? styles.active : ''}`}
                  onClick={() => dispatch(approvePost(post.id))}
                >
                  Approve
                </button>

                <button
                  className={`${styles.btn} ${styles.reject} ${status === 'rejected' ? styles.active : ''}`}
                  onClick={() =>
                    dispatch(
                      rejectPost({ id: post.id, reason: 'Rules violation.' }),
                    )
                  }
                >
                  Reject
                </button>

                <button
                  className={`${styles.btn} ${styles.reset} ${status === 'pending' ? styles.active : ''}`}
                  onClick={() => dispatch(resetPostStatus(post.id))}
                >
                  Reset
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
