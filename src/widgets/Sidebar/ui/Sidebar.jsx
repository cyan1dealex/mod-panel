import { Link, NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

const navItems = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/posts', label: 'Queue' },
];

export const Sidebar = () => {
  return (
    <aside className={styles.sidebar}>
      <Link to="/" className={styles.logo}>
        ModPanel
      </Link>
      <nav className={styles.nav}>
        {navItems.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};
