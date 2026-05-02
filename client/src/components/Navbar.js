import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!isAuthenticated) return null;

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => navigate('/home')}>
        <span className="brand-icon">⬡</span>
        <span className="brand-text">DOA<span className="brand-accent">-LLM</span></span>
      </div>

      <div className="navbar-links">
        <button
          className={`nav-link ${location.pathname === '/home' ? 'active' : ''}`}
          onClick={() => navigate('/home')}
        >
          Dashboard
        </button>
        <button
          className={`nav-link ${location.pathname === '/traditional' ? 'active' : ''}`}
          onClick={() => navigate('/traditional')}
        >
          Traditional
        </button>
        <button
          className={`nav-link ${location.pathname === '/doa' ? 'active' : ''}`}
          onClick={() => navigate('/doa')}
        >
          DOA Optimized
        </button>
      </div>

      <div className="navbar-user">
        <span className="user-name">{user?.name}</span>
        <button className="btn-logout" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
