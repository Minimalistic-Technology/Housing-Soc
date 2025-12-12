import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Button from './Button';
import { tokens } from '../styles/tokens';

/**
 * NavBar Component
 * Responsive navigation header with mobile hamburger menu
 * 
 * @param {Object} props - Component props
 * @param {Function} props.onCTAClick - Handler for CTA button clicks
 */
const NavBar = ({ onCTAClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const headerStyles = {
    position: 'sticky',
    top: 0,
    zIndex: 50,
    backgroundColor: tokens.colors.background,
    boxShadow: tokens.shadows.sm,
    borderBottom: `1px solid ${tokens.colors.gray[100]}`
  };

  const navStyles = {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: `0 ${tokens.spacing.sm}`
  };

  const navContainerStyles = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '64px'
  };

  const logoStyles = {
    fontSize: tokens.typography.fontSize['2xl'],
    fontWeight: tokens.typography.fontWeight.bold,
    fontFamily: tokens.typography.fontFamily.heading,
    color: tokens.colors.primary,
    textDecoration: 'none'
  };

  const desktopNavStyles = {
    display: 'none',
    gap: tokens.spacing.sm,
    alignItems: 'center'
  };

  const mobileMenuButtonStyles = {
    display: 'flex',
    padding: tokens.spacing.xs,
    borderRadius: tokens.borderRadius.lg,
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    transition: `background-color ${tokens.transitions.fast}`,
    alignItems: 'center',
    justifyContent: 'center'
  };

  const mobileMenuStyles = {
    display: 'block',
    padding: `${tokens.spacing.sm} 0`,
    borderTop: `1px solid ${tokens.colors.gray[100]}`
  };

  const mobileMenuContentStyles = {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacing.sm
  };

  return (
    <header style={headerStyles} role="banner">
      <nav style={navStyles} aria-label="Main navigation">
        <div style={navContainerStyles}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <a href="/" style={logoStyles} aria-label="LaunchPad Home">
              LaunchPad
            </a>
          </div>

          {/* Desktop Navigation */}
          <div 
            style={{
              ...desktopNavStyles,
              ...(window.innerWidth >= 768 ? { display: 'flex' } : {})
            }}
            className="desktop-nav"
          >
            <Button
              variant="secondary"
              onClick={() => onCTAClick('login', '/auth/login')}
              ariaLabel="Navigate to login page"
            >
              Login
            </Button>
            <Button
              variant="primary"
              onClick={() => onCTAClick('signup', '/auth/signup')}
              ariaLabel="Navigate to sign up page"
            >
              Sign up
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            style={{
              ...mobileMenuButtonStyles,
              ...(window.innerWidth >= 768 ? { display: 'none' } : {})
            }}
            className="mobile-menu-button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? (
              <X size={24} color={tokens.colors.darkText} />
            ) : (
              <Menu size={24} color={tokens.colors.darkText} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div 
            id="mobile-menu"
            style={mobileMenuStyles} 
            role="menu"
            className="mobile-menu"
          >
            <div style={mobileMenuContentStyles}>
              <Button
                variant="secondary"
                onClick={() => {
                  onCTAClick('login', '/auth/login');
                  setMobileMenuOpen(false);
                }}
                ariaLabel="Navigate to login page"
                fullWidth
              >
                Login
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  onCTAClick('signup', '/auth/signup');
                  setMobileMenuOpen(false);
                }}
                ariaLabel="Navigate to sign up page"
                fullWidth
              >
                Sign up
              </Button>
            </div>
          </div>
        )}
      </nav>

      <style>
        {`
          @media (min-width: 768px) {
            .desktop-nav {
              display: flex !important;
            }
            .mobile-menu-button {
              display: none !important;
            }
          }
          
          @media (max-width: 767px) {
            .mobile-menu {
              display: block;
            }
          }
          
          .mobile-menu-button:hover {
            background-color: ${tokens.colors.gray[100]};
          }
          
          .mobile-menu-button:focus-visible {
            outline: 2px solid ${tokens.colors.primary};
            outline-offset: 2px;
          }
        `}
      </style>
    </header>
  );
};

export default NavBar;