import { useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  approvePost,
  rejectPost,
  resetPostStatus,
} from '@/entities/post';
import { Modal } from '@/shared/ui/Modal';
import styles from './ModerationActions.module.css';

export const ModerationActions = ({ postId, status = 'pending' }) => {
  const dispatch = useDispatch();
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [reason, setReason] = useState('');

  const handleClose = () => {
    setIsRejectModalOpen(false);
    setReason('');
  };

  const handleConfirmReject = (e) => {
    e.preventDefault();
    const trimmedReason = reason.trim();

    dispatch(
      rejectPost({
        id: postId,
        reason: trimmedReason || 'The reason is not specified.',
      })
    );

    handleClose();
  };

  return (
    <>
      <div className={styles.nav}>
        <button
          className={`${styles.btn} ${styles.approve} ${status === 'approved' ? styles.active : ''}`}
          onClick={() => dispatch(approvePost(postId))}
        >
          Approve
        </button>

        <button
          className={`${styles.btn} ${styles.reject} ${status === 'rejected' ? styles.active : ''}`}
          onClick={() => setIsRejectModalOpen(true)}
        >
          {status === "rejected" ? "Edit" : "Reject"}
        </button>

        <button
          className={`${styles.btn} ${styles.reset} ${status === 'pending' ? styles.active : ''}`}
          onClick={() => dispatch(resetPostStatus(postId))}
        >
          Reset
        </button>
      </div>

      <Modal
        isOpen={isRejectModalOpen}
        onClose={handleClose}
        title="Reject post"
      >
        <form className={styles.rejectForm} onSubmit={handleConfirmReject}>
          <textarea
            className={styles.textarea}
            placeholder="Enter the reason for rejection..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={4}
            autoFocus
          />

          <div className={styles.modalActions}>
            <button
              type="button"
              className={styles.btn}
              onClick={handleClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`${styles.btn} ${styles.reject} ${styles.active}`}
            >
              Confirm reject
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
};