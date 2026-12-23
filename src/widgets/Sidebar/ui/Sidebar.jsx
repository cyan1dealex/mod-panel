import styles from './Sidebar.module.css';

export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        <button className={styles.link}>Dashboard</button>
        <button className={`${styles.link} ${styles.active}`}>Queue</button>
        <button className={styles.link}>Approved</button>
        <button className={styles.link}>Rejected</button>
      </nav>
    </aside>
  );
}