import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="page">
    <h1>Page not found</h1>
    <p>Looks like the collection you’re searching for has moved.</p>
    <Link to="/" className="btn">
      Go Home
    </Link>
  </div>
);

export default NotFoundPage;

