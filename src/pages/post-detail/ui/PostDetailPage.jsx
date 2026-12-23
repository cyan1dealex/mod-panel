import { useParams } from 'react-router-dom';

import styles from './PostDetailPage.module.css';

export const PostDetailPage = () => {
  const { id } = useParams();

  return <h1>Post #{id}</h1>;
};
