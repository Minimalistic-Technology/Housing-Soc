import React, { useEffect } from 'react';
import Button from '../components/Button';
import { tokens } from '../styles/tokens';
import { updateMetaTags } from '../utils/seo';
import { useAnalytics } from '../hooks/useAnalytics';

/**
 * Sign Up Page Component
 * Full-page registration form
 */
const SignupPage = ({ onNavigate }) => {
  const { trackPageView } = useAnalytics();

  useEffect(() => {
    // Update SEO meta tags
    updateMetaTags({
      title: 'Sign Up - LaunchPad',
      description: 'Create your LaunchPad account and start deploying today.',
      ogTitle: 'Sign Up - LaunchPad',
      ogDescription: 'Join thousands of developers using LaunchPad.'
    });

    // Track page view
    trackPageView('/auth/signup');
  }, [trackPageView]);

  const containerStyles = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: tokens.colors.gray[50],
    padding: tokens.spacing.sm
  };

  const cardStyles = {
    maxWidth: '448px',
    width: '100%',
    backgroundColor: tokens.colors.background,
    padding: tokens.spacing.lg,
    borderRadius: tokens.borderRadius.xl,
    boxShadow: tokens.shadows.lg
  };

  const headerStyles = {
    textAlign: 'center',
    marginBottom: tokens.spacing.lg
  };

  const titleStyles = {
    fontSize: tokens.typography.fontSize['3xl'],
    fontWeight: tokens.typography.fontWeight.bold,
    fontFamily: tokens.typography.fontFamily.heading,
    color: tokens.colors.darkText,
    marginBottom: tokens.spacing.sm
  };

  const subtitleStyles = {
    fontSize: tokens.typography.fontSize.base,
    fontFamily: tokens.typography.fontFamily.body,
    color: tokens.colors.mutedText,
    marginBottom: tokens.spacing.md
  };

  const formStyles = {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacing.md
  };

  const labelStyles = {
    display: 'block',
    fontSize: tokens.typography.fontSize.sm,
    fontWeight: tokens.typography.fontWeight.semibold,
    fontFamily: tokens.typography.fontFamily.body,
    color: tokens.colors.darkText,
    marginBottom: tokens.spacing.xs
  };

  const inputStyles = {
    width: '100%',
    padding: tokens.spacing.sm,
    fontSize: tokens.typography.fontSize.base,
    fontFamily: tokens.typography.fontFamily.body,
    color: tokens.colors.darkText,
    backgroundColor: tokens.colors.background,
    border: `2px solid ${tokens.colors.gray[300]}`,
    borderRadius: tokens.borderRadius.md,
    transition: `border-color ${tokens.transitions.fast}`,
    outline: 'none'
  };

  const linkStyles = {
    color: tokens.colors.primary,
    textDecoration: 'none',
    fontSize: tokens.typography.fontSize.sm,
    fontWeight: tokens.typography.fontWeight.semibold,
    transition: `color ${tokens.transitions.fast}`
  };

  const dividerStyles = {
    textAlign: 'center',
    margin: `${tokens.spacing.md} 0`,
    position: 'relative'
  };

  const dividerTextStyles = {
    position: 'relative',
    display: 'inline-block',
    padding: `0 ${tokens.spacing.sm}`,
    backgroundColor: tokens.colors.background,
    color: tokens.colors.mutedText,
    fontSize: tokens.typography.fontSize.sm,
    zIndex: 1
  };

  const dividerLineStyles = {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: '1px',
    backgroundColor: tokens.colors.gray[300]
  };

  const helperTextStyles = {
    fontSize: tokens.typography.fontSize.xs,
    color: tokens.colors.mutedText,
    marginTop: tokens.spacing.xs
  };

  return (
    <main style={containerStyles}>
      <div style={cardStyles}>
        {/* Header */}
        <div style={headerStyles}>
          <h1 style={titleStyles}>Create Your Account</h1>
          <p style={subtitleStyles}>
            Join thousands of developers using LaunchPad
          </p>
        </div>

        {/* Signup Form */}
        <form style={formStyles} aria-label="Sign up form">
          {/* Full Name Field */}
          <div>
            <label htmlFor="fullName" style={labelStyles}>
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="John Doe"
              style={inputStyles}
              required
              aria-required="true"
              onFocus={(e) => e.target.style.borderColor = tokens.colors.primary}
              onBlur={(e) => e.target.style.borderColor = tokens.colors.gray[300]}
            />
          </div>

          {/* Email Field */}
          <div>
            <label htmlFor="email" style={labelStyles}>
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              style={inputStyles}
              required
              aria-required="true"
              onFocus={(e) => e.target.style.borderColor = tokens.colors.primary}
              onBlur={(e) => e.target.style.borderColor = tokens.colors.gray[300]}
            />
          </div>

          {/* Password Field */}
          <div>
            <label htmlFor="password" style={labelStyles}>
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              style={inputStyles}
              required
              aria-required="true"
              aria-describedby="password-requirements"
              onFocus={(e) => e.target.style.borderColor = tokens.colors.primary}
              onBlur={(e) => e.target.style.borderColor = tokens.colors.gray[300]}
            />
            <p id="password-requirements" style={helperTextStyles}>
              Must be at least 8 characters with a mix of letters and numbers
            </p>
          </div>

          {/* Confirm Password Field */}
          <div>
            <label htmlFor="confirmPassword" style={labelStyles}>
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              style={inputStyles}
              required
              aria-required="true"
              onFocus={(e) => e.target.style.borderColor = tokens.colors.primary}
              onBlur={(e) => e.target.style.borderColor = tokens.colors.gray[300]}
            />
          </div>

          {/* Terms & Conditions */}
          <label 
            style={{ 
              display: 'flex', 
              alignItems: 'flex-start', 
              cursor: 'pointer',
              fontSize: tokens.typography.fontSize.sm,
              color: tokens.colors.mutedText
            }}
          >
            <input
              type="checkbox"
              required
              aria-required="true"
              style={{ 
                marginRight: tokens.spacing.xs, 
                marginTop: '2px',
                cursor: 'pointer' 
              }}
            />
            <span>
              I agree to the{' '}
              <a
                href="/terms"
                style={linkStyles}
                onMouseEnter={(e) => e.target.style.color = '#0952CC'}
                onMouseLeave={(e) => e.target.style.color = tokens.colors.primary}
              >
                Terms of Service
              </a>
              {' '}and{' '}
              <a
                href="/privacy"
                style={linkStyles}
                onMouseEnter={(e) => e.target.style.color = '#0952CC'}
                onMouseLeave={(e) => e.target.style.color = tokens.colors.primary}
              >
                Privacy Policy
              </a>
            </span>
          </label>

          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            fullWidth
            ariaLabel="Create your account"
          >
            Create Account
          </Button>
        </form>

        {/* Divider */}
        <div style={dividerStyles}>
          <div style={dividerLineStyles}></div>
          <span style={dividerTextStyles}>or</span>
        </div>

        {/* Login Link */}
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: tokens.typography.fontSize.sm, color: tokens.colors.mutedText }}>
            Already have an account?{' '}
            <a
              href="/auth/login"
              style={linkStyles}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/auth/login');
              }}
              onMouseEnter={(e) => e.target.style.color = '#0952CC'}
              onMouseLeave={(e) => e.target.style.color = tokens.colors.primary}
            >
              Log in
            </a>
          </p>
        </div>

        {/* Back to Home */}
        <div style={{ marginTop: tokens.spacing.md }}>
          <Button
            variant="secondary"
            onClick={() => onNavigate('/')}
            fullWidth
            ariaLabel="Go back to home page"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </main>
  );
};

export default SignupPage;