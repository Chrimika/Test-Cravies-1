/**
 * CTAButton Component System
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Standardized Call-to-Action button component
 * Eliminates duplicate CTA patterns across 8+ components
 * Includes pre-configured variants: BuildBundleButton, SeeMoreReviewsButton, WriteReviewButton
 */

import React from 'react';
import { Button } from './Button';

interface CTAButtonProps {
  text?: string;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  className?: string;
  size?: 'medium' | 'large';
  disabled?: boolean;
}

/**
 * Standardized Call-to-Action button component
 * Eliminates duplicate CTA patterns across 8+ components
 * 
 * Common patterns:
 * - "BUILD YOUR BUNDLE" (most common)
 * - "SEE MORE REVIEWS" 
 * - "WRITE A REVIEW"
 * - Consistent green primary styling
 */
export const CTAButton: React.FC<CTAButtonProps> = ({
  text = 'BUILD YOUR BUNDLE',
  variant = 'primary',
  onClick,
  className = '',
  size = 'large',
  disabled = false
}) => {
  const variantStyles = {
    primary: 'bg-action-green hover:bg-green-600 font-[900]',
    secondary: 'bg-neutral-orange hover:bg-orange-600 font-[900]'
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={onClick}
      disabled={disabled}
      className={`${variantStyles[variant]} ${className}`}
    >
      {text}
    </Button>
  );
};

/**
 * Pre-configured CTA buttons for common use cases
 */
export const BuildBundleButton: React.FC<Omit<CTAButtonProps, 'text'>> = (props) => (
  <CTAButton text="BUILD YOUR BUNDLE" {...props} />
);

export const SeeMoreReviewsButton: React.FC<Omit<CTAButtonProps, 'text'>> = (props) => (
  <CTAButton text="SEE MORE REVIEWS" {...props} />
);

export const WriteReviewButton: React.FC<Omit<CTAButtonProps, 'text' | 'variant'>> = (props) => (
  <CTAButton text="WRITE A REVIEW" variant="secondary" {...props} />
);

export default CTAButton;