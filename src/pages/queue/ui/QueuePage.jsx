import { PostCard, mockPosts } from '@/entities/post';

import styles from "./QueuePage.module.css"

export const QueuePage = () => {
  return (
    <div className={styles.postsList}>
      {mockPosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};
