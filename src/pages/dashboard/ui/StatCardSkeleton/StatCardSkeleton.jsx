import styles from './StatCardSkeleton.module.css';

export const StatCardSkeleton = () => {
  return (
    <div className={styles.card} aria-hidden="true">
      <div className={`${styles.bone} ${styles.label}`} />
      <div className={`${styles.bone} ${styles.value}`} />
    </div>
  );
};