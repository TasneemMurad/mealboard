import { Link } from 'react-router-dom';

function NotFoundPage() {
    return (
        <div className="empty-state-box" style={{ marginTop: '110px' }}>
            <div className="empty-state-icon">🍳</div>
            <h3>404 — Page Not Found</h3>
            <p>The page you are looking for doesn't exist or has been moved.</p>
            <Link to="/" className="empty-reset-btn" style={{ display: 'inline-block', textDecoration: 'none' }}>
                Back to Home
            </Link>
        </div>
    );
}

export default NotFoundPage;