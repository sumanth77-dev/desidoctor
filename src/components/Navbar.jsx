import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.css';

export default function Navbar() {
  const navigate = useNavigate();
  const { user, isAuthenticated, signOut } = useAuth();

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (!error) {
      navigate('/');
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          ArogyaAI
        </Link>
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link to="/" className="navbar-link">Home</Link>
          </li>
          {isAuthenticated && (
            <>
              <li className="navbar-item">
                <Link to="/dashboard" className="navbar-link">Dashboard</Link>
              </li>
              <li className="navbar-item">
                <Link to="/symptom-check" className="navbar-link">Health Check</Link>
              </li>
              <li className="navbar-item">
                <Link to="/history" className="navbar-link">History</Link>
              </li>
              <li className="navbar-item">
                <Link to="/profile" className="navbar-link">Profile</Link>
              </li>
            </>
          )}
          {isAuthenticated && user ? (
            <li className="navbar-item">
              <div className="navbar-user">
                <span className="navbar-user-email">{user.email}</span>
                <button className="navbar-signout-btn" onClick={handleSignOut}>
                  Sign Out
                </button>
              </div>
            </li>
          ) : (
            <li className="navbar-item">
              <Link to="/login" className="navbar-link navbar-login-link">Login</Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}
