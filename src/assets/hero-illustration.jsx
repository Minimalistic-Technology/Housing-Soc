import React from 'react';
import { tokens } from '../styles/tokens';

/**
 * Hero Illustration Component
 * SVG illustration for the hero section
 * Features a rocket launch animation-ready design
 * 
 * @param {Object} props - Component props
 * @param {number} props.width - SVG width
 * @param {number} props.height - SVG height
 * @param {string} props.className - Additional CSS classes
 */
const HeroIllustration = ({ 
  width = 500, 
  height = 400, 
  className = '' 
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 500 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Rocket launching into space, symbolizing fast deployment"
      style={{ maxWidth: '100%', height: 'auto' }}
    >
      <title>LaunchPad Rocket Illustration</title>
      <desc>An illustration showing a rocket launching into space with stars, representing fast and efficient deployment</desc>
      
      {/* Background circles */}
      <circle 
        cx="250" 
        cy="200" 
        r="180" 
        fill={tokens.colors.primary} 
        opacity="0.1" 
      />
      <circle 
        cx="250" 
        cy="200" 
        r="140" 
        fill={tokens.colors.accent} 
        opacity="0.1" 
      />
      <circle 
        cx="250" 
        cy="200" 
        r="100" 
        fill={tokens.colors.primary} 
        opacity="0.05" 
      />
      
      {/* Stars - scattered around */}
      <g className="stars">
        <circle cx="150" cy="100" r="3" fill={tokens.colors.accent} />
        <circle cx="350" cy="120" r="2" fill={tokens.colors.primary} />
        <circle cx="180" cy="180" r="2" fill={tokens.colors.accent} />
        <circle cx="320" cy="160" r="3" fill={tokens.colors.primary} />
        <circle cx="380" cy="220" r="2" fill={tokens.colors.accent} />
        <circle cx="120" cy="240" r="2" fill={tokens.colors.primary} />
        <circle cx="370" cy="280" r="3" fill={tokens.colors.accent} />
        <circle cx="140" cy="300" r="2" fill={tokens.colors.primary} />
      </g>
      
      {/* Rocket body */}
      <g className="rocket">
        {/* Main body */}
        <path
          d="M250 80 L270 160 L290 200 L250 220 L210 200 L230 160 Z"
          fill={tokens.colors.primary}
        />
        
        {/* Window */}
        <circle 
          cx="250" 
          cy="140" 
          r="15" 
          fill={tokens.colors.background} 
        />
        <circle 
          cx="250" 
          cy="140" 
          r="10" 
          fill={`${tokens.colors.primary}30`} 
        />
        
        {/* Side fins */}
        <path
          d="M210 200 L190 210 L200 220 Z"
          fill={tokens.colors.accent}
        />
        <path
          d="M290 200 L310 210 L300 220 Z"
          fill={tokens.colors.accent}
        />
        
        {/* Top cone */}
        <path
          d="M230 160 L250 80 L270 160 Z"
          fill={`${tokens.colors.primary}cc`}
        />
        
        {/* Details/rivets */}
        <circle cx="250" cy="180" r="2" fill={tokens.colors.background} opacity="0.5" />
        <circle cx="250" cy="195" r="2" fill={tokens.colors.background} opacity="0.5" />
      </g>
      
      {/* Flames/exhaust */}
      <g className="flames">
        {/* Outer flame - orange */}
        <path
          d="M240 220 L235 260 L245 245 L250 280 L255 245 L265 260 L260 220"
          fill={tokens.colors.error}
          opacity="0.8"
        />
        
        {/* Middle flame - orange-yellow */}
        <path
          d="M243 225 L240 265 L250 250 L260 265 L257 225"
          fill="#FFA500"
          opacity="0.9"
        />
        
        {/* Inner flame - yellow */}
        <path
          d="M245 230 L242 258 L250 248 L258 258 L255 230"
          fill="#FFD700"
          opacity="0.95"
        />
      </g>
      
      {/* Launch pad base */}
      <g className="launch-pad">
        <rect 
          x="200" 
          y="285" 
          width="100" 
          height="8" 
          rx="2"
          fill={tokens.colors.gray[300]} 
        />
        <rect 
          x="180" 
          y="293" 
          width="140" 
          height="4" 
          rx="2"
          fill={tokens.colors.gray[400]} 
        />
      </g>
      
      {/* Smoke clouds */}
      <g className="smoke" opacity="0.3">
        <ellipse 
          cx="230" 
          cy="290" 
          rx="20" 
          ry="10" 
          fill={tokens.colors.gray[400]} 
        />
        <ellipse 
          cx="270" 
          cy="290" 
          rx="20" 
          ry="10" 
          fill={tokens.colors.gray[400]} 
        />
        <ellipse 
          cx="250" 
          cy="295" 
          rx="25" 
          ry="12" 
          fill={tokens.colors.gray[500]} 
        />
      </g>
      
      {/* Sparkles around rocket */}
      <g className="sparkles">
        <path 
          d="M200 150 L202 152 L200 154 L198 152 Z" 
          fill={tokens.colors.accent} 
        />
        <path 
          d="M300 170 L302 172 L300 174 L298 172 Z" 
          fill={tokens.colors.primary} 
        />
        <path 
          d="M280 130 L282 132 L280 134 L278 132 Z" 
          fill={tokens.colors.accent} 
        />
      </g>
    </svg>
  );
};

export default HeroIllustration;