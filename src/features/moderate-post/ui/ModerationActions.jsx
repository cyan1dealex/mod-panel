import { useDispatch } from 'react-redux';
import {
  approvePost,
  rejectPost,
  resetPostStatus,
} from '@/entities/post';
import styles from './ModerationActions.module.css';

export const ModerationActions = ({ postId, status = 'pending' }) => {
  const dispatch = useDispatch();

  return (
    <div className={styles.nav}>
      <button
        className={`${styles.btn} ${styles.approve} ${status === 'approved' ? styles.active : ''}`}
        onClick={() => dispatch(approvePost(postId))}
      >
        Approve
      </button>

      <button
        className={`${styles.btn} ${styles.reject} ${status === 'rejected' ? styles.active : ''}`}
        onClick={() =>
          dispatch(rejectPost({ id: postId, reason: 'Rules violation.' }))
        }
      >
        Reject
      </button>

      <button
        className={`${styles.btn} ${styles.reset} ${status === 'pending' ? styles.active : ''}`}
        onClick={() => dispatch(resetPostStatus(postId))}
      >
        Reset
      </button>
    </div>
  );
};