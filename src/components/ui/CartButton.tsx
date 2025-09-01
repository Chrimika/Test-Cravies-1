/**
 * CRAVIES - CartButton Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Shopping cart button component with price display and brand styling
 */

import React from 'react';
import { useBrandShadow } from '../../hooks';

interface CartButtonProps {
  text: string;
  price: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'dark';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export const CartButton: React.FC<CartButtonProps> = ({
  text,
  price,
  variant = 'primary',
  size = 'large',
  disabled = false,
  onClick,
  className = '',
}) => {
  const { fullBrandClasses } = useBrandShadow('large');
  const baseClasses = `w-full touch-target font-body font-[900] rounded-md flex items-center justify-between focus:outline-none ${fullBrandClasses}`;
  
  const variantClasses = {
    primary: 'bg-action-green text-white hover:bg-green-600 focus:ring-action-green',
    secondary: 'bg-gradient-orange text-white hover:opacity-90 focus:ring-orange-start',
    outline: 'border-2 border-neutral-orange text-neutral-orange bg-transparent hover:bg-neutral-orange hover:text-white focus:ring-neutral-orange',
    dark: 'bg-text-dark text-white hover:bg-gray-700 focus:ring-gray-500',
  };
  
  const sizeClasses = {
    small: 'px-4 py-2 text-sm gap-2',
    medium: 'px-6 py-4 text-base gap-3',
    large: 'px-6 py-4 text-lg gap-3',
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
    <button
      className={classes}
      onClick={onClick}
      disabled={disabled}
      type="button"
      style={{ fontWeight: 900 }}
    >
      <span className="font-[900]">{text}</span>
      <span className="font-[900]">{price}</span>
    </button>
  );
};

export default CartButton;