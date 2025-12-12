 import React, { useState } from 'react';
import { Globe } from 'lucide-react';
import { tokens } from '../styles/tokens';

/**
 * Footer Component
 * Site footer with contact info, legal links, and language selector
 */
const Footer = () => {
  const [language, setLanguage] = useState('en');

  const footerStyles = {
    backgroundColor: tokens.colors.gray[900],
    color: tokens.colors.background,
    padding: `${tokens.spacing.xl} 0`,
    marginTop: 'auto'
  };

  const containerStyles = {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: `0 ${tokens.spacing.sm}`
  };

  const gridStyles = {
    display: 'grid',
    gridTemplateColumns: 'repeat(1, 1fr)',
    gap: tokens.spacing.lg,
    marginBottom: tokens.spacing.lg
  };

  const sectionTitleStyles = {
    fontSize: tokens.typography.fontSize.xl,
    fontWeight: tokens.typography.fontWeight.bold,
    fontFamily: tokens.typography.fontFamily.heading,
    marginBottom: tokens.spacing.sm,
    color: tokens.colors.background
  };

  const textMutedStyles = {
    color: tokens.colors.gray[400],
    lineHeight: tokens.typography.lineHeight.relaxed
  };

  const linkStyles = {
    color: tokens.colors.gray[400],
    textDecoration: 'none',
    transition: `color ${tokens.transitions.fast}`,
    display: 'block',
    marginBottom: tokens.spacing.xs
  };

  const selectStyles = {
    backgroundColor: tokens.colors.gray[800],
    color: tokens.colors.background,
    padding: `${tokens.spacing.xs} ${tokens.spacing.sm}`,
    paddingRight: tokens.spacing.lg,
    borderRadius: tokens.borderRadius.lg,
    border: 'none',
    fontSize: tokens.typography.fontSize.base,
    cursor: 'pointer',
    appearance: 'none',
    backgroundImage: 'none'
  };

  const selectContainerStyles = {
    position: 'relative',
    display: 'inline-block',
    width: 'auto'
  };

  const copyrightStyles = {
    borderTop: `1px solid ${tokens.colors.gray[800]}`,
    paddingTop: tokens.spacing.lg,
    textAlign: 'center',
    color: tokens.colors.gray[400],
    fontSize: tokens.typography.fontSize.sm
  };

  return (
    <footer style={footerStyles} role="contentinfo">
      <div style={containerStyles}>
        {/* Footer Grid */}
        <div 
          style={{
            ...gridStyles,
            gridTemplateColumns: window.innerWidth >= 640 
              ? 'repeat(2, 1fr)' 
              : 'repeat(1, 1fr)',
            ...(window.innerWidth >= 1024 && {
              gridTemplateColumns: 'repeat(4, 1fr)'
            })
          }}
          className="footer-grid"
        >
          {/* Company Info */}
          <div>
            <h3 style={sectionTitleStyles}>LaunchPad</h3>
            <p style={{ ...textMutedStyles, marginBottom: tokens.spacing.sm }}>
              Building the future of web deployment, one launch at a time.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ ...sectionTitleStyles, fontSize: tokens.typography.fontSize.lg }}>
              Contact
            </h4>
            <address style={{ ...textMutedStyles, fontStyle: 'normal' }}>
              <p style={{ marginBottom: tokens.spacing.xs }}>
                <a 
                  href="mailto:support@launchpad.dev" 
                  style={linkStyles}
                  onMouseEnter={(e) => e.target.style.color = tokens.colors.background}
                  onMouseLeave={(e) => e.target.style.color = tokens.colors.gray[400]}
                >
                  support@launchpad.dev
                </a>
              </p>
              <p style={{ marginBottom: tokens.spacing.xs }}>San Francisco, CA</p>
              <p>United States</p>
            </address>
          </div>

          {/* Legal */}
          <div>
            <h4 style={{ ...sectionTitleStyles, fontSize: tokens.typography.fontSize.lg }}>
              Legal
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li>
                <a
                  href="/privacy"
                  style={linkStyles}
                  onMouseEnter={(e) => e.target.style.color = tokens.colors.background}
                  onMouseLeave={(e) => e.target.style.color = tokens.colors.gray[400]}
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  style={linkStyles}
                  onMouseEnter={(e) => e.target.style.color = tokens.colors.background}
                  onMouseLeave={(e) => e.target.style.color = tokens.colors.gray[400]}
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="/cookies"
                  style={linkStyles}
                  onMouseEnter={(e) => e.target.style.color = tokens.colors.background}
                  onMouseLeave={(e) => e.target.style.color = tokens.colors.gray[400]}
                >
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Language Selector */}
          <div>
            <h4 style={{ ...sectionTitleStyles, fontSize: tokens.typography.fontSize.lg }}>
              Language
            </h4>
            <div style={selectContainerStyles}>
              <label htmlFor="language-select" className="sr-only">
                Select language
              </label>
              <select
                id="language-select"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                style={selectStyles}
                aria-label="Language selector"
              >
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
                <option value="ja">日本語</option>
                <option value="zh">中文</option>
              </select>
              <Globe
                size={18}
                style={{
                  position: 'absolute',
                  right: tokens.spacing.xs,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  pointerEvents: 'none',
                  color: tokens.colors.gray[400]
                }}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div style={copyrightStyles}>
          <p>&copy; {new Date().getFullYear()} LaunchPad. All rights reserved.</p>
        </div>
      </div>

      <style>
        {`
          @media (min-width: 640px) {
            .footer-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          
          @media (min-width: 1024px) {
            .footer-grid {
              grid-template-columns: repeat(4, 1fr) !important;
            }
          }
          
          select:focus-visible {
            outline: 2px solid ${tokens.colors.primary};
            outline-offset: 2px;
          }
        `}
      </style>
    </footer>
  );
};

export default Footer;