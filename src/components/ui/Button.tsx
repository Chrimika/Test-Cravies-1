/**
 * CRAVIES - Button Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Reusable button component with brand shadow styling
 */

import React from 'react';
import { useBrandShadow } from '../../hooks';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'icon' | 'dark';
  size?: 'small' | 'medium' | 'large' | 'icon';
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  badge?: number | string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  onClick,
  className = '',
  badge,
}) => {
  const { fullBrandClasses } = useBrandShadow(size === 'icon' ? 'small' : 'large');
  const baseClasses = `touch-target font-body font-[900] rounded-md inline-flex items-center justify-center focus:outline-none ${fullBrandClasses}`;
  
  const variantClasses = {
    primary: 'bg-action-green text-white hover:bg-green-600 font-[900] focus:ring-action-green',
    secondary: 'bg-gradient-orange text-white hover:opacity-90 focus:ring-orange-start',
    outline: 'border-2 border-neutral-orange text-neutral-orange bg-transparent hover:bg-neutral-orange hover:text-white focus:ring-neutral-orange',
    icon: 'bg-neutral-orange text-white hover:bg-orange-600 focus:ring-neutral-orange',
    dark: 'bg-text-dark text-white hover:bg-gray-700 focus:ring-gray-500',
  };
  
  const sizeClasses = {
    small: 'px-4 py-2 text-sm gap-2',
    medium: 'px-6 py-4 text-base gap-3',
    large: 'px-6 py-4 text-lg gap-3',
    icon: 'w-8 h-8 p-0 text-sm',
  };
  
  const disabledClasses = disabled 
    ? 'opacity-50 cursor-not-allowed' 
    : 'cursor-pointer';

  const classes = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${sizeClasses[size]}
    ${disabledClasses}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <div className="relative inline-flex">
      <button
        className={classes}
        onClick={onClick}
        disabled={disabled}
        type="button"
        style={{ fontWeight: 900 }}
      >
        {children}
      </button>
      {badge && (
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-text-dark text-white text-xs rounded-full flex items-center justify-center shadow-sm">
          {badge}
        </div>
      )}
    </div>
  );
};

export default Button;