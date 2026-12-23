import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';

import styles from './PostDetailPage.module.css';

export const PostDetailPage = () => {
  const { id } = useParams();

  return (
    <div className={styles.posts}>
      <Link to="/posts">← Back</Link>
      <h1>Post #{id}</h1>
    </div>
  );
};
