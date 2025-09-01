/**
 * SubscriptionBenefit Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Unified component replacing duplicate implementations
 * Supports both 'numbered' and 'card' variants with unified interface
 */

import React from 'react';
import Typography from '../ui/Typography';

interface SubscriptionBenefitProps {
  title: string;
  description: string;
  titleColor?: string;
  step?: string;
  bgColor?: string;
  variant?: 'card' | 'numbered';
}

/**
 * Unified SubscriptionBenefit component that handles both variants:
 * - 'numbered': With step number and colored background (SubscriptionSection)
 * - 'card': White background with colored title (PDPSubscriptionSection)
 * 
 * Eliminates duplicate SubscriptionBenefit components across sections
 */
export const SubscriptionBenefit: React.FC<SubscriptionBenefitProps> = ({
  title,
  description,
  titleColor = 'text-text-dark',
  step,
  bgColor = 'bg-white',
  variant = 'card'
}) => {
  const isNumbered = variant === 'numbered';
  const textColor = isNumbered ? 'text-white' : 'text-text-dark';
  const finalTitleColor = isNumbered ? 'text-white' : titleColor;

  return (
    <div className={`${bgColor} border-2 border-text-black rounded-lg p-4 md:p-6`}>
      {/* Large number - only for numbered variant */}
      {isNumbered && step && (
        <div className="text-white text-4xl md:text-5xl font-bold mb-3">
          {step}
        </div>
      )}
      
      {/* Title */}
      <Typography 
        variant="h3" 
        className={`font-display text-lg md:text-xl font-bold ${finalTitleColor} ${isNumbered ? 'mb-2' : 'mb-3'}`}
      >
        {title}
      </Typography>
      
      {/* Description */}
      <Typography 
        variant="body" 
        className={`text-sm md:text-base ${textColor} leading-relaxed`}
      >
        {description}
      </Typography>
    </div>
  );
};

export default SubscriptionBenefit;