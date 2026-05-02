import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useApi from '../hooks/useApi';
import './Auth.css';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [formError, setFormError] = useState('');
  const { login, isAuthenticated } = useAuth();
  const { post, loading } = useApi();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) navigate('/home');
  }, [isAuthenticated, navigate]);

  const validateEmail = (email) => /^\S+@\S+\.\S+$/.test(email);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setFormError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!formData.email || !formData.password) {
      return setFormError('Both fields are required.');
    }

    if (!validateEmail(formData.email)) {
      return setFormError('Please enter a valid email address.');
    }

    try {
      const data = await post('/auth/login', formData);
      login(data.user, data.token);
      navigate('/home');
    } catch (err) {
      setFormError(err.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="grid-bg" />

      <div className="auth-container fade-in">
        <div className="auth-logo">
          <span className="logo-hex">⬡</span>
          <div>
            <div className="logo-title">DOA-LLM</div>
            <div className="logo-subtitle">Detection System</div>
          </div>
        </div>

        <h2 className="auth-heading">Sign In</h2>
        <p className="auth-subheading">Access your detection dashboard</p>

        <form onSubmit={handleSubmit} className="auth-form">
          {formError && <div className="alert alert-error">{formError}</div>}

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="text"
              name="email"
              className="form-input"
              placeholder="you@university.edu"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-input"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
            />
          </div>

          <button type="submit" className="btn-primary auth-btn" disabled={loading}>
            {loading ? <><span className="spinner" /> &nbsp;Authenticating...</> : 'Sign In'}
          </button>
        </form>

        <p className="auth-switch">
          No account yet?{' '}
          <Link to="/signup" className="auth-link">Create one</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
