import { PostCard, mockPosts } from '@/entities/post';

import styles from './PostsPage.module.css';

export const PostsPage = () => {
  return (
    <div className={styles.postsList}>
      {mockPosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};
