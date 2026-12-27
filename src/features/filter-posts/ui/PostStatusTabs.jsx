import styles from './PostStatusTabs.module.css';

const TABS = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
];

export const PostStatusTabs = ({ activeFilter, counts, onChange }) => {
  return (
    <div className={styles.tabs} role="tablist" aria-label="Filter posts by status">
      {TABS.map(({ value, label }) => {
        const isActive = activeFilter === value;

        return (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`${styles.tab} ${styles[value]} ${isActive ? styles.active : ''}`}
            onClick={() => onChange(value)}
          >
            <span>{label}</span>
            <span className={styles.count}>{counts[value] ?? 0}</span>
          </button>
        );
      })}
    </div>
  );
};