import { useState } from 'react';
import { useSelector } from 'react-redux';
import { mockPosts, PostCard } from '@/entities/post';
import { ModerationActions } from '@/features/moderate-post';
import { PostStatusTabs } from '@/features/filter-posts';
import styles from './PostsPage.module.css';

export const PostsPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [visibleIds, setVisibleIds] = useState(() => mockPosts.map((p) => p.id));
  const statuses = useSelector((state) => state.moderation.statuses);
  const reasons = useSelector((state) => state.moderation.reasons);

  const handleFilterChange = (nextFilter) => {
    setActiveFilter(nextFilter);
    setVisibleIds(
      nextFilter === 'all'
        ? mockPosts.map((p) => p.id)
        : mockPosts
            .filter((p) => (statuses[p.id] ?? 'pending') === nextFilter)
            .map((p) => p.id)
    );
  };

  const counts = { all: mockPosts.length, pending: 0, approved: 0, rejected: 0 };
  mockPosts.forEach((p) => {
    counts[statuses[p.id] ?? 'pending'] += 1;
  });

  const filteredPosts = mockPosts.filter((post) => visibleIds.includes(post.id));

  return (
  <section className={styles.postsPage}>
    <h1 className={styles.title}>Moderation queue</h1>

    <PostStatusTabs
      activeFilter={activeFilter}
      counts={counts}
      onChange={handleFilterChange}
    />

    <div className={styles.postsList}>
      {filteredPosts.length === 0 ? (
        <p className={styles.empty}>No posts in this category.</p>
      ) : (
        filteredPosts.map((post) => {
          const status = statuses[post.id] ?? 'pending';
          const isChanged = activeFilter !== 'all' && status !== activeFilter;

          return (
            <div
              key={post.id}
              className={isChanged ? styles.changedCard : undefined}
            >
              <PostCard
                post={post}
                status={status}
                reason={reasons[post.id]}
                actions={<ModerationActions postId={post.id} status={status} />}
              />
            </div>
          );
        })
      )}
    </div>
  </section>
);
};