import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <input className={styles.search} placeholder="Search..." />
      <div className={styles.profile}>Profile</div>
    </header>
  );
};

export default Header;
