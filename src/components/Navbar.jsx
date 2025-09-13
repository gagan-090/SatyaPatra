import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    onLogout();
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <i className="fas fa-shield-alt"></i>
            <span>Authenticity Validator</span>
          </Link>

          <div className={`navbar-menu ${isMenuOpen ? 'is-active' : ''}`}>
            <div className="navbar-start">
              <Link 
                to="/" 
                className={`navbar-item ${isActive('/') ? 'is-active' : ''}`}
              >
                Home
              </Link>
              <Link 
                to="/verify" 
                className={`navbar-item ${isActive('/verify') ? 'is-active' : ''}`}
              >
                Verify Certificate
              </Link>
              {user?.role === 'institution' && (
                <Link 
                  to="/institution" 
                  className={`navbar-item ${isActive('/institution') ? 'is-active' : ''}`}
                >
                  Institution Portal
                </Link>
              )}
              {user?.role === 'admin' && (
                <Link 
                  to="/admin" 
                  className={`navbar-item ${isActive('/admin') ? 'is-active' : ''}`}
                >
                  Admin Dashboard
                </Link>
              )}
            </div>

            <div className="navbar-end">
              {user ? (
                <div className="navbar-user">
                  <div className="user-info">
                    <span className="user-name">{user.name}</span>
                    <span className="user-role">{user.role}</span>
                  </div>
                  <div className="navbar-dropdown">
                    <Link to="/profile" className="navbar-item">
                      <i className="fas fa-user"></i>
                      Profile
                    </Link>
                    <button onClick={handleLogout} className="navbar-item">
                      <i className="fas fa-sign-out-alt"></i>
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <div className="navbar-auth">
                  <Link to="/login" className="btn btn-secondary">
                    Login
                  </Link>
                  <Link to="/signup" className="btn btn-primary">
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>

          <button 
            className={`navbar-burger ${isMenuOpen ? 'is-active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          background: var(--glass-bg);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--glass-border);
          padding: var(--space-4) 0;
        }

        .navbar-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .navbar-brand {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--font-size-xl);
          font-weight: 800;
          color: var(--text-primary);
          text-decoration: none;
          transition: all var(--transition-normal);
        }

        .navbar-brand:hover {
          transform: scale(1.05);
        }

        .navbar-brand i {
          color: var(--primary-blue);
          font-size: var(--font-size-2xl);
        }

        .navbar-menu {
          display: flex;
          align-items: center;
          gap: var(--space-8);
        }

        .navbar-start {
          display: flex;
          align-items: center;
          gap: var(--space-6);
        }

        .navbar-end {
          display: flex;
          align-items: center;
          gap: var(--space-4);
        }

        .navbar-item {
          color: var(--text-secondary);
          text-decoration: none;
          font-weight: 500;
          padding: var(--space-2) var(--space-3);
          border-radius: var(--radius-md);
          transition: all var(--transition-normal);
          position: relative;
        }

        .navbar-item:hover {
          color: var(--primary-blue);
          background: var(--glass-bg);
        }

        .navbar-item.is-active {
          color: var(--primary-blue);
          background: var(--glass-bg);
        }

        .navbar-item.is-active::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 50%;
          transform: translateX(-50%);
          width: 20px;
          height: 2px;
          background: var(--primary-gradient);
          border-radius: var(--radius-full);
        }

        .navbar-auth {
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }

        .navbar-user {
          position: relative;
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }

        .user-info {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }

        .user-name {
          font-weight: 600;
          color: var(--text-primary);
          font-size: var(--font-size-sm);
        }

        .user-role {
          font-size: var(--font-size-xs);
          color: var(--text-secondary);
          text-transform: capitalize;
        }

        .navbar-dropdown {
          position: absolute;
          top: 100%;
          right: 0;
          background: var(--bg-primary);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-xl);
          padding: var(--space-2);
          min-width: 150px;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-10px);
          transition: all var(--transition-normal);
        }

        .navbar-user:hover .navbar-dropdown {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .navbar-dropdown .navbar-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-3);
          border-radius: var(--radius-md);
          width: 100%;
          text-align: left;
        }

        .navbar-burger {
          display: none;
          flex-direction: column;
          gap: 4px;
          background: none;
          border: none;
          cursor: pointer;
          padding: var(--space-2);
        }

        .navbar-burger span {
          width: 25px;
          height: 3px;
          background: var(--text-primary);
          border-radius: var(--radius-full);
          transition: all var(--transition-normal);
        }

        .navbar-burger.is-active span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }

        .navbar-burger.is-active span:nth-child(2) {
          opacity: 0;
        }

        .navbar-burger.is-active span:nth-child(3) {
          transform: rotate(-45deg) translate(7px, -6px);
        }

        @media (max-width: 768px) {
          .navbar-menu {
            position: fixed;
            top: 100%;
            left: 0;
            right: 0;
            background: var(--bg-primary);
            border-top: 1px solid var(--glass-border);
            padding: var(--space-4);
            flex-direction: column;
            gap: var(--space-4);
            transform: translateY(-100%);
            opacity: 0;
            visibility: hidden;
            transition: all var(--transition-normal);
          }

          .navbar-menu.is-active {
            transform: translateY(0);
            opacity: 1;
            visibility: visible;
          }

          .navbar-start {
            flex-direction: column;
            width: 100%;
            gap: var(--space-2);
          }

          .navbar-end {
            flex-direction: column;
            width: 100%;
            gap: var(--space-2);
          }

          .navbar-auth {
            flex-direction: column;
            width: 100%;
          }

          .navbar-user {
            flex-direction: column;
            width: 100%;
          }

          .user-info {
            align-items: center;
          }

          .navbar-dropdown {
            position: static;
            opacity: 1;
            visibility: visible;
            transform: none;
            box-shadow: none;
            border: none;
            background: transparent;
            padding: 0;
          }

          .navbar-burger {
            display: flex;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
