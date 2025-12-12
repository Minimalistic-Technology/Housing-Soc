import React from 'react';
import { tokens } from '../styles/tokens';

/**
 * Button Component
 * Reusable button with primary and secondary variants
 * Meets WCAG 2.1 AA accessibility standards
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Button content
 * @param {'primary' | 'secondary'} props.variant - Button style variant
 * @param {Function} props.onClick - Click handler
 * @param {string} props.ariaLabel - Accessible label for screen readers
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.disabled - Whether button is disabled
 * @param {string} props.type - Button type (button, submit, reset)
 * @param {boolean} props.fullWidth - Whether button should take full width
 */
const Button = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  ariaLabel,
  className = '',
  disabled = false,
  type = 'button',
  fullWidth = false
}) => {
  const baseStyles = {
    padding: '12px 20px',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: tokens.typography.fontWeight.semibold,
    fontFamily: tokens.typography.fontFamily.body,
    transition: `all ${tokens.transitions.base}`,
    cursor: disabled ? 'not-allowed' : 'pointer',
    border: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    opacity: disabled ? 0.6 : 1,
    width: fullWidth ? '100%' : 'auto'
  };

  const variantStyles = {
    primary: {
      backgroundColor: tokens.colors.primary,
      color: tokens.colors.background,
      border: '2px solid transparent'
    },
    secondary: {
      backgroundColor: 'transparent',
      color: tokens.colors.primary,
      border: `2px solid ${tokens.colors.primary}`
    }
  };

  const hoverStyles = {
    primary: {
      backgroundColor: '#0952CC', // Darker shade of primary
    },
    secondary: {
      backgroundColor: tokens.colors.primary,
      color: tokens.colors.background
    }
  };

  const focusStyles = {
    outline: 'none',
    boxShadow: `0 0 0 4px ${tokens.colors.primary}40` // 40 is 25% opacity in hex
  };

  const [isHovered, setIsHovered] = React.useState(false);
  const [isFocused, setIsFocused] = React.useState(false);

  const combinedStyles = {
    ...baseStyles,
    ...variantStyles[variant],
    ...(isHovered && !disabled ? hoverStyles[variant] : {}),
    ...(isFocused && !disabled ? focusStyles : {})
  };

  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      aria-label={ariaLabel}
      aria-disabled={disabled}
      disabled={disabled}
      className={className}
      style={combinedStyles}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    >
      {children}
    </button>
  );
};

export default Button;