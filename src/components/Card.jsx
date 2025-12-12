import React from 'react';
import { tokens } from '../styles/tokens';

/**
 * Card Component
 * Reusable card for displaying features, testimonials, or content blocks
 * 
 * @param {Object} props - Component props
 * @param {React.Component} props.icon - Lucide icon component
 * @param {string} props.title - Card title
 * @param {string} props.description - Card description
 * @param {string} props.className - Additional CSS classes
 * @param {React.ReactNode} props.children - Optional children to override default content
 */
const Card = ({ 
  icon: Icon, 
  title, 
  description, 
  className = '',
  children 
}) => {
  const cardStyles = {
    backgroundColor: tokens.colors.background,
    padding: tokens.spacing.md,
    borderRadius: tokens.borderRadius.xl,
    boxShadow: tokens.shadows.sm,
    border: `1px solid ${tokens.colors.gray[100]}`,
    transition: `all ${tokens.transitions.base}`,
    height: '100%',
    display: 'flex',
    flexDirection: 'column'
  };

  const iconContainerStyles = {
    display: 'inline-flex',
    padding: tokens.spacing.sm,
    borderRadius: tokens.borderRadius.lg,
    backgroundColor: `${tokens.colors.primary}15`, // 15 is ~8% opacity
    marginBottom: tokens.spacing.sm,
    width: 'fit-content'
  };

  const titleStyles = {
    fontSize: tokens.typography.fontSize.xl,
    fontWeight: tokens.typography.fontWeight.semibold,
    fontFamily: tokens.typography.fontFamily.heading,
    color: tokens.colors.darkText,
    marginBottom: tokens.spacing.xs,
    lineHeight: tokens.typography.lineHeight.tight
  };

  const descriptionStyles = {
    fontSize: tokens.typography.fontSize.base,
    fontFamily: tokens.typography.fontFamily.body,
    color: tokens.colors.mutedText,
    lineHeight: tokens.typography.lineHeight.relaxed,
    flex: 1
  };

  const [isHovered, setIsHovered] = React.useState(false);

  const hoverStyles = isHovered ? {
    boxShadow: tokens.shadows.md,
    transform: 'translateY(-2px)'
  } : {};

  return (
    <div
      className={className}
      style={{ ...cardStyles, ...hoverStyles }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children ? (
        children
      ) : (
        <>
          {Icon && (
            <div style={iconContainerStyles}>
              <Icon 
                size={28} 
                style={{ color: tokens.colors.primary }} 
                aria-hidden="true" 
              />
            </div>
          )}
          
          {title && (
            <h3 style={titleStyles}>
              {title}
            </h3>
          )}
          
          {description && (
            <p style={descriptionStyles}>
              {description}
            </p>
          )}
        </>
      )}
    </div>
  );
};

export default Card; 