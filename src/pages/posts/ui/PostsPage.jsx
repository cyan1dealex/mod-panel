import { useSelector } from 'react-redux';
import { PostCard, mockPosts } from '@/entities/post';
import { ModerationActions } from '@/features/moderate-post';
import styles from './PostsPage.module.css';

export const PostsPage = () => {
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
            <div key={post.id}>
              <PostCard
                post={post}
                status={status}
                actions={<ModerationActions postId={post.id} status={status} />}
              />
              {reason && <p>Reject reason: {reason}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
};
