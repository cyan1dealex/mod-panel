import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { mockPosts, PostCard } from '@/entities/post';
import { ModerationActions } from '@/features/moderate-post';
import { PostStatusTabs } from '@/features/filter-posts';
import styles from './PostsPage.module.css';

const VALID_FILTERS = ['all', 'pending', 'approved', 'rejected'];

export const PostsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const statuses = useSelector((state) => state.moderation.statuses);
  const reasons = useSelector((state) => state.moderation.reasons);

  // read active filter from URL
  const urlStatus = searchParams.get('status');
  const activeFilter = VALID_FILTERS.includes(urlStatus) ? urlStatus : 'all';

  // initialize visibleIds matching the filter from URL on first load
  const [visibleIds, setVisibleIds] = useState(() =>
    activeFilter === 'all'
      ? mockPosts.map((p) => p.id)
      : mockPosts
          .filter((p) => (statuses[p.id] ?? 'pending') === activeFilter)
          .map((p) => p.id)
  );

  const handleFilterChange = (nextFilter) => {
    if (nextFilter === 'all') {
      searchParams.delete('status');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ status: nextFilter }, { replace: true });
    }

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

  const filteredPosts = mockPosts.filter((p) => visibleIds.includes(p.id));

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