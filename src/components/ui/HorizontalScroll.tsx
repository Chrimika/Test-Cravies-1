/**
 * CRAVIES - HorizontalScroll Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Reusable horizontal scroll container component
 * Eliminates duplicate scroll patterns across sections
 */

import React from 'react';

interface HorizontalScrollProps {
  children: React.ReactNode;
  className?: string;
  showScrollbar?: boolean;
  gap?: string;
  itemWidth?: string;
  padding?: string;
}

/**
 * Reusable horizontal scroll container component
 * Eliminates duplicate scroll patterns in VideoContentSection, SocialProofSection, BenefitsSection
 */
export const HorizontalScroll: React.FC<HorizontalScrollProps> = ({
  children,
  className = '',
  showScrollbar = false,
  gap = 'gap-4 md:gap-6',
  itemWidth,
  padding = 'px-4 md:px-8'
}) => {
  const scrollbarClass = showScrollbar ? '' : 'scrollbar-hide';
  const itemWidthClass = itemWidth ? `[&>*]:${itemWidth}` : '[&>*]:flex-shrink-0';
  
  return (
    <div className={`${padding} ${className}`}>
      <div className={`flex overflow-x-auto ${scrollbarClass} ${gap} ${itemWidthClass}`}>
        {children}
      </div>
    </div>
  );
};

export default HorizontalScroll;