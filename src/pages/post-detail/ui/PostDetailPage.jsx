import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { mockPosts } from '@/entities/post';
import { ModerationActions } from '@/features/moderate-post';
import styles from './PostDetailPage.module.css';

export const PostDetailPage = () => {
  const { id } = useParams();
  const post = mockPosts.find((p) => String(p.id) === String(id));

  const status = useSelector(
    (state) => state.moderation.statuses[post?.id] ?? 'pending',
  );
  const reason = useSelector((state) => state.moderation.reasons[post?.id]);

  if (!post) {
    return (
      <div className={styles.page}>
        <Link to="/posts" className={styles.backLink}>
          ← Back to queue
        </Link>
        <p>Post not found.</p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Link to="/posts" className={styles.backLink}>
        ← Back to queue
      </Link>

      <article className={styles.card}>
        <div className={styles.meta}>
          <div className={styles.metaLeft}>
            <span>ID #{post.id}</span>
            <span>·</span>
            <span>Author #{post.userId}</span>
            <div className={styles.tags}>
              {post.tags?.map((tag) => (
                <span key={tag} className={styles.tag}>
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <span className={`${styles.badge} ${styles[status]}`}>{status}</span>
        </div>

        <h1 className={styles.title}>{post.title}</h1>
        <p className={styles.body}>{post.body}</p>

        <div className={styles.stats}>
          <span>👁 {post.views} views</span>
          {post.reactions && (
            <>
              <span>👍 {post.reactions.likes} likes</span>
              <span>👎 {post.reactions.dislikes} dislikes</span>
            </>
          )}
        </div>

        {status === 'rejected' && reason && (
          <div className={styles.rejectReason}>
            <strong>Reject reason:</strong> {reason}
          </div>
        )}

        <div className={styles.footer}>
          <ModerationActions postId={post.id} status={status} />
        </div>
      </article>
    </div>
  );
};
