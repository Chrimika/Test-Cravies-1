/**
 * CRAVIES - Card Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Reusable card component with multiple variants for different content types
 */

import React from 'react';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'review' | 'product' | 'flavor';
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  className = '',
  onClick,
}) => {
  const baseClasses = 'rounded-md transition-all duration-200';
  
  const variantClasses = {
    default: 'bg-white shadow-md p-6 hover:shadow-lg',
    review: 'bg-white shadow-md p-4 border border-gray-100 hover:shadow-lg',
    product: 'bg-white shadow-md p-4 hover:shadow-lg hover:scale-105 cursor-pointer',
    flavor: 'bg-white rounded-md p-4 border-2 border-transparent hover:border-primary-yellow transition-all duration-200 cursor-pointer',
  };
  
  const interactiveClasses = onClick ? 'cursor-pointer' : '';

  const classes = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${interactiveClasses}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  return (
    <div
      className={classes}
      onClick={handleClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      } : undefined}
    >
      {children}
    </div>
  );
};

export default Card;