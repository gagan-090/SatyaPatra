import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const LoginPage = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'student'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock login logic
      const mockUser = {
        id: 1,
        name: 'John Doe',
        email: formData.email,
        role: formData.role,
        avatar: null
      };

      onLogin(mockUser);
      
      // Redirect based on role
      const redirectPath = getRedirectPath(formData.role);
      navigate(redirectPath);
    } catch (err) {
      setError('Invalid email or password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getRedirectPath = (role) => {
    switch (role) {
      case 'admin':
        return '/admin';
      case 'institution':
        return '/institution';
      case 'employer':
        return '/verify';
      case 'student':
        return '/verify';
      default:
        return '/';
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-background">
        <div className="auth-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>

      <div className="container">
        <div className="auth-container">
          <div className="auth-card card animate-fadeInUp">
            <div className="auth-header">
              <div className="auth-logo">
                <i className="fas fa-shield-alt"></i>
                <span>Authenticity Validator</span>
              </div>
              <h1 className="auth-title">Welcome Back</h1>
              <p className="auth-subtitle">Sign in to your account to continue</p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              {error && (
                <div className="error-message">
                  <i className="fas fa-exclamation-circle"></i>
                  {error}
                </div>
              )}

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  <i className="fas fa-envelope"></i>
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  <i className="fas fa-lock"></i>
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="input"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="role" className="form-label">
                  <i className="fas fa-user-tag"></i>
                  Role
                </label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="select"
                  required
                >
                  <option value="student">Student</option>
                  <option value="employer">Employer</option>
                  <option value="institution">Institution</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div className="form-options">
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span className="checkmark"></span>
                  Remember me
                </label>
                <Link to="/forgot-password" className="forgot-link">
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg auth-submit"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="spinner"></div>
                    Signing In...
                  </>
                ) : (
                  <>
                    <i className="fas fa-sign-in-alt"></i>
                    Sign In
                  </>
                )}
              </button>
            </form>

            <div className="auth-footer">
              <p>
                Don't have an account?{' '}
                <Link to="/signup" className="auth-link">
                  Sign up here
                </Link>
              </p>
            </div>
          </div>

          <div className="auth-illustration animate-slideInRight">
            <div className="illustration-card">
              <div className="illustration-icon">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <h3>Secure Access</h3>
              <p>Your academic credentials are protected with enterprise-grade security.</p>
              <div className="security-features">
                <div className="security-item">
                  <i className="fas fa-shield-alt"></i>
                  <span>2FA Authentication</span>
                </div>
                <div className="security-item">
                  <i className="fas fa-lock"></i>
                  <span>Encrypted Data</span>
                </div>
                <div className="security-item">
                  <i className="fas fa-eye"></i>
                  <span>Privacy Protected</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .auth-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          padding: var(--space-20) 0;
        }

        .auth-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--primary-gradient);
          z-index: -1;
        }

        .auth-shapes {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
        }

        .shape {
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          animation: float 6s ease-in-out infinite;
        }

        .shape-1 {
          width: 300px;
          height: 300px;
          top: 10%;
          left: -10%;
          animation-delay: 0s;
        }

        .shape-2 {
          width: 200px;
          height: 200px;
          top: 60%;
          right: -5%;
          animation-delay: 2s;
        }

        .shape-3 {
          width: 150px;
          height: 150px;
          bottom: 20%;
          left: 20%;
          animation-delay: 4s;
        }

        .auth-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-16);
          align-items: center;
          max-width: 1000px;
          margin: 0 auto;
        }

        .auth-card {
          padding: var(--space-8);
          max-width: 500px;
          width: 100%;
        }

        .auth-header {
          text-align: center;
          margin-bottom: var(--space-8);
        }

        .auth-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
          font-size: var(--font-size-xl);
          font-weight: 800;
          color: white;
          margin-bottom: var(--space-6);
        }

        .auth-logo i {
          color: var(--primary-blue);
          font-size: var(--font-size-2xl);
        }

        .auth-title {
          font-size: var(--font-size-3xl);
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: var(--space-2);
        }

        .auth-subtitle {
          color: var(--text-secondary);
          font-size: var(--font-size-lg);
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .form-label {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-weight: 600;
          color: var(--text-primary);
        }

        .form-label i {
          color: var(--primary-blue);
          width: 16px;
        }

        .error-message {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-3) var(--space-4);
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: var(--radius-lg);
          color: var(--error-red);
          font-size: var(--font-size-sm);
        }

        .form-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: var(--space-2) 0;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          cursor: pointer;
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
        }

        .checkbox-label input[type="checkbox"] {
          display: none;
        }

        .checkmark {
          width: 18px;
          height: 18px;
          border: 2px solid var(--glass-border);
          border-radius: var(--radius-sm);
          position: relative;
          transition: all var(--transition-normal);
        }

        .checkbox-label input[type="checkbox"]:checked + .checkmark {
          background: var(--primary-blue);
          border-color: var(--primary-blue);
        }

        .checkbox-label input[type="checkbox"]:checked + .checkmark::after {
          content: '✓';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: white;
          font-size: 12px;
          font-weight: bold;
        }

        .forgot-link {
          color: var(--primary-blue);
          text-decoration: none;
          font-size: var(--font-size-sm);
          font-weight: 500;
          transition: color var(--transition-normal);
        }

        .forgot-link:hover {
          color: var(--primary-indigo);
        }

        .auth-submit {
          width: 100%;
          margin-top: var(--space-4);
        }

        .auth-footer {
          text-align: center;
          margin-top: var(--space-6);
          padding-top: var(--space-6);
          border-top: 1px solid var(--glass-border);
        }

        .auth-link {
          color: var(--primary-blue);
          text-decoration: none;
          font-weight: 600;
          transition: color var(--transition-normal);
        }

        .auth-link:hover {
          color: var(--primary-indigo);
        }

        .auth-illustration {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .illustration-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-radius: var(--radius-2xl);
          padding: var(--space-8);
          text-align: center;
          max-width: 400px;
          width: 100%;
          box-shadow: var(--shadow-2xl);
        }

        .illustration-icon {
          width: 80px;
          height: 80px;
          background: var(--primary-gradient);
          border-radius: var(--radius-2xl);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto var(--space-6);
        }

        .illustration-icon i {
          font-size: var(--font-size-3xl);
          color: white;
        }

        .illustration-card h3 {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: var(--space-4);
        }

        .illustration-card p {
          color: var(--text-secondary);
          margin-bottom: var(--space-6);
          line-height: 1.6;
        }

        .security-features {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .security-item {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-2);
          background: var(--glass-bg);
          border-radius: var(--radius-lg);
        }

        .security-item i {
          color: var(--success-green);
          width: 20px;
        }

        .security-item span {
          font-weight: 500;
          color: var(--text-primary);
        }

        @media (max-width: 768px) {
          .auth-container {
            grid-template-columns: 1fr;
            gap: var(--space-8);
          }

          .auth-card {
            padding: var(--space-6);
          }

          .form-options {
            flex-direction: column;
            gap: var(--space-3);
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;
