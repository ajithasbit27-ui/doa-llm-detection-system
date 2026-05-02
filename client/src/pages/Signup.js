import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useApi from '../hooks/useApi';
import './Auth.css';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [formError, setFormError] = useState('');
  const [success, setSuccess] = useState('');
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

    if (!formData.name || !formData.email || !formData.password) {
      return setFormError('All fields are required.');
    }

    if (formData.name.trim().length < 2) {
      return setFormError('Name must be at least 2 characters.');
    }

    if (!validateEmail(formData.email)) {
      return setFormError('Please enter a valid email address.');
    }

    if (formData.password.length < 6) {
      return setFormError('Password must be at least 6 characters.');
    }

    try {
      const data = await post('/auth/signup', formData);
      setSuccess('Account created! Redirecting...');
      setTimeout(() => {
        login(data.user, data.token);
        navigate('/home');
      }, 800);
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

        <h2 className="auth-heading">Create Account</h2>
        <p className="auth-subheading">Join the detection platform</p>

        <form onSubmit={handleSubmit} className="auth-form">
          {formError && <div className="alert alert-error">{formError}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="name"
              className="form-input"
              placeholder="Dr. Jane Smith"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
            />
          </div>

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
              placeholder="Min. 6 characters"
              value={formData.password}
              onChange={handleChange}
              autoComplete="new-password"
            />
          </div>

          <button type="submit" className="btn-primary auth-btn" disabled={loading}>
            {loading ? <><span className="spinner" /> &nbsp;Creating Account...</> : 'Create Account'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{' '}
          <Link to="/login" className="auth-link">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
