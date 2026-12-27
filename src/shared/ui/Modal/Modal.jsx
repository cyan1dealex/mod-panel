import { createPortal } from 'react-dom';
import { useEscapeKey, useFocusLock, useScrollLock } from '@/shared/lib/hooks';
import styles from './Modal.module.css';

export const Modal = ({ isOpen, onClose, title, children }) => {
  useEscapeKey(isOpen, onClose);
  useFocusLock(isOpen);
  useScrollLock(isOpen);

  if (!isOpen) return null;

  return createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className={styles.header}>
          {title && <h2 className={styles.title}>{title}</h2>}
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <div className={styles.content}>{children}</div>
      </div>
    </div>,
    document.body
  );
};