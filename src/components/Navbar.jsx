import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <>
    <nav className="nav-root">
        <div className="nav-inner">
          {/* Logo */}
          <Link to="/" className="nav-logo" onClick={() => setMenuOpen(false)}>
            <div className="nav-logo-icon">⚡</div>
            <span className="nav-logo-text">Shadow<span>Shift</span></span>
          </Link>

          {/* Desktop nav */}
          <div className="nav-links">
            {user ? (
              <>
                <Link to="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}>Dashboard</Link>
                <Link to="/upload"    className={`nav-link ${isActive('/upload')    ? 'active' : ''}`}>Upload</Link>
                <Link to="/my-media"  className={`nav-link ${isActive('/my-media')  ? 'active' : ''}`}>My Media</Link>
                <div className="nav-divider" />
                <span className="nav-email">{user.email}</span>
                <button className="nav-btn-logout" onClick={logout}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className={`nav-link ${isActive('/login') ? 'active' : ''}`}>Login</Link>
                <Link to="/register" className="nav-btn-register">Register</Link>
              </>
            )}
          </div>

          {/* Hamburger */}
          <button
            className={`nav-hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </button>
        </div>

        {/* Mobile drawer */}
        <div className={`nav-drawer ${menuOpen ? 'open' : ''}`}>
          <div className="nav-drawer-inner">
            {user ? (
              <>
                <div className="nav-drawer-email">{user.email}</div>
                <div className="nav-drawer-divider" />
                <Link to="/dashboard" className={`nav-drawer-link ${isActive('/dashboard') ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
                  Dashboard
                </Link>
                <Link to="/upload"    className={`nav-drawer-link ${isActive('/upload')    ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
                  ⚡ Upload
                </Link>
                <Link to="/my-media"  className={`nav-drawer-link ${isActive('/my-media')  ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
                  My Media
                </Link>
                <div className="nav-drawer-divider" />
                <button className="nav-drawer-logout" onClick={() => { logout(); setMenuOpen(false); }}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className={`nav-drawer-link ${isActive('/login') ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
                  Login
                </Link>
                <Link to="/register" className="nav-drawer-register" onClick={() => setMenuOpen(false)}>
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}