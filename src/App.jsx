import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './styles/global.css';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import VerificationPage from './pages/VerificationPage';
import VerificationReportPage from './pages/VerificationReportPage';
import InstitutionPortal from './pages/InstitutionPortal';
import AdminDashboard from './pages/AdminDashboard';
import ProfileSettings from './pages/ProfileSettings';

function App() {
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Load theme from localStorage
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);

    // Load user from localStorage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <div className="App">
        <Navbar user={user} onLogout={handleLogout} />
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
        
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route 
            path="/login" 
            element={
              user ? <Navigate to={getRedirectPath(user.role)} /> : 
              <LoginPage onLogin={handleLogin} />
            } 
          />
          <Route 
            path="/signup" 
            element={
              user ? <Navigate to={getRedirectPath(user.role)} /> : 
              <SignupPage onLogin={handleLogin} />
            } 
          />
          <Route 
            path="/verify" 
            element={
              <VerificationPage user={user} />
            } 
          />
          <Route 
            path="/report/:id" 
            element={
              <VerificationReportPage user={user} />
            } 
          />
          <Route 
            path="/institution" 
            element={
              user?.role === 'institution' || user?.role === 'admin' ? 
              <InstitutionPortal user={user} /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/admin" 
            element={
              user?.role === 'admin' ? 
              <AdminDashboard user={user} /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/profile" 
            element={
              user ? 
              <ProfileSettings user={user} onUpdate={handleLogin} /> : 
              <Navigate to="/login" />
            } 
          />
        </Routes>
        
        <Footer />
      </div>
    </Router>
  );
}

// Helper function to determine redirect path based on user role
function getRedirectPath(role) {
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
}

export default App;