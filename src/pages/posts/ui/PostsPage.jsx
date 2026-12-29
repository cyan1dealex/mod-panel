import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { PostCard, useGetPostsQuery } from '@/entities/post';
import { ModerationActions } from '@/features/moderate-post';
import { PostStatusTabs } from '@/features/filter-posts';
import styles from './PostsPage.module.css';

const VALID_FILTERS = ['all', 'pending', 'approved', 'rejected'];

const getVisibleIds = (posts, statuses, filter) => {
  if (filter === 'all') {
    return posts.map((p) => p.id);
  }
  return posts
    .filter((p) => (statuses[p.id] ?? 'pending') === filter)
    .map((p) => p.id);
};

export const PostsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const statuses = useSelector((state) => state.moderation.statuses);
  const reasons = useSelector((state) => state.moderation.reasons);

  const { data, isLoading, isError, error } = useGetPostsQuery({
    limit: 50,
    skip: 0,
  });
  const posts = data?.posts ?? [];

  // Read active filter from URL (?status=pending)
  const urlStatus = searchParams.get('status');
  const activeFilter = VALID_FILTERS.includes(urlStatus) ? urlStatus : 'all';

  // Store a snapshot of posts
  const [visibleIds, setVisibleIds] = useState(null);

  // Make a snapshot
  useEffect(() => {
    if (posts.length > 0 && visibleIds === null) {
      setVisibleIds(getVisibleIds(posts, statuses, activeFilter));
    }
  }, [posts, statuses, activeFilter, visibleIds]);

  // Change filter tab using URL params
  const handleFilterChange = (nextFilter) => {
    const nextParams = new URLSearchParams(searchParams);
    if (nextFilter === 'all') {
      nextParams.delete('status');
    } else {
      nextParams.set('status', nextFilter);
    }
    setSearchParams(nextParams, { replace: true });
    setVisibleIds(getVisibleIds(posts, statuses, nextFilter));
  };

  // Calculating tab counts
  const counts = { all: posts.length, pending: 0, approved: 0, rejected: 0 };
  posts.forEach((p) => {
    counts[statuses[p.id] ?? 'pending'] += 1;
  });

  // Set filtered posts
  const filteredPosts = visibleIds
    ? posts.filter((p) => visibleIds.includes(p.id))
    : [];

  return (
    <section className={styles.postsPage}>
      <h1 className={styles.title}>Moderation queue</h1>

      <PostStatusTabs
        activeFilter={activeFilter}
        counts={counts}
        onChange={handleFilterChange}
      />

      <div className={styles.postsList}>
        {isLoading ? (
          // Array.from({ length: 5 }, (_, i) => <PostCardSkeleton key={i} />)
          Array.from({ length: 5 }, (_, i) => <p key={i}>Skeleton...</p>)
        ) : isError ? (
          <p className={styles.empty}>
            Failed to load posts ({error?.status ?? 'network error'}).
          </p>
        ) : filteredPosts.length === 0 ? (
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
                  actions={
                    <ModerationActions postId={post.id} status={status} />
                  }
                />
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};
