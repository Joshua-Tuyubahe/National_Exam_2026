/**
 * 404 Not Found page
 */
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="page-container">
      <div className="text-center py-5">
        <i className="bi bi-exclamation-triangle text-warning" style={{ fontSize: '5rem' }}></i>
        <h1 className="display-4 mt-3">404</h1>
        <p className="lead text-muted">Page not found</p>
        <Link to="/dashboard" className="btn btn-primary">
          <i className="bi bi-house me-2"></i>
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
