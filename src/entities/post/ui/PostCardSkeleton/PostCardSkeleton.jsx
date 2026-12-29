import styles from './PostCardSkeleton.module.css';

export const PostCardSkeleton = () => {
  return (
    <div className={styles.card} aria-hidden="true">
      <div className={styles.header}>
        <div className={`${styles.bone} ${styles.title}`} />
        <div className={`${styles.bone} ${styles.badge}`} />
      </div>

      <div className={styles.body}>
        <div className={`${styles.bone} ${styles.line}`} />
        <div className={`${styles.bone} ${styles.lineShort}`} />
      </div>

      <div className={styles.actions}>
        <div className={`${styles.bone} ${styles.btn}`} />
        <div className={`${styles.bone} ${styles.btn}`} />
      </div>
    </div>
  );
};