import { Link } from 'react-router-dom';

export const NotFoundPage = () => {
  return (
    <div>
      <h1>404</h1>
      <p>Page is not found.</p>
      <Link to="/">Back to main page</Link>
    </div>
  );
};