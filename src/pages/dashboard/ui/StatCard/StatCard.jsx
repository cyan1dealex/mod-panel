import styles from './StatCard.module.css';

export const StatCard = ({ label, value, variant }) => {
  const variantClass = variant ? styles[variant] ?? '' : '';

  return (
    <div className={`${styles.card} ${variantClass}`.trim()}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
    </div>
  );
};