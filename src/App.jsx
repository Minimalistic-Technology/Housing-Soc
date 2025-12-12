import React, { useState } from 'react';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import './styles/global.css';

/**
 * Main App Component
 * Handles routing between Landing, Login, and Signup pages
 */
function App() {
  const [currentRoute, setCurrentRoute] = useState('/');

  // Simple client-side routing
  const handleNavigate = (route) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Update browser URL without page reload (optional)
    if (window.history && window.history.pushState) {
      window.history.pushState({}, '', route);
    }
  };

  // Handle browser back/forward buttons
  React.useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Render appropriate page based on route
  const renderPage = () => {
    switch (currentRoute) {
      case '/auth/login':
        return <LoginPage onNavigate={handleNavigate} />;
      
      case '/auth/signup':
        return <SignupPage onNavigate={handleNavigate} />;
      
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="app">
      {/* Skip to main content link for accessibility */}
      <a href="#main-content" className="skip-to-main">
        Skip to main content
      </a>
      
      {/* Main content */}
      <div id="main-content">
        {renderPage()}
      </div>
    </div>
  );
}

export default App;