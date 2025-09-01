/**
 * ResponsiveGrid & TwoColumnGrid Components
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Eliminates duplicate grid patterns across 6+ components
 * Provides responsive column configurations and two-column layouts with order switching
 */

import React from 'react';

interface ResponsiveGridProps {
  children: React.ReactNode;
  columns?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
  };
  gap?: string;
  className?: string;
  itemsCenter?: boolean;
  autoFit?: boolean;
  minItemWidth?: string;
}

/**
 * Responsive grid component that eliminates duplicate grid patterns
 * Found in 6+ components with patterns like:
 * - grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12
 * - grid-cols-2 md:grid-cols-4 gap-4 md:gap-6
 * - order-1 lg:order-1 / order-2 lg:order-2
 */
export const ResponsiveGrid: React.FC<ResponsiveGridProps> = ({
  children,
  columns = { mobile: 1, tablet: 2, desktop: 2 },
  gap = 'gap-8 md:gap-12',
  className = '',
  itemsCenter = false,
  autoFit = false,
  minItemWidth
}) => {
  // Generate responsive grid classes
  const gridCols = autoFit && minItemWidth 
    ? `grid-cols-[repeat(auto-fit,minmax(${minItemWidth},1fr))]`
    : `grid-cols-${columns.mobile} md:grid-cols-${columns.tablet} lg:grid-cols-${columns.desktop}`;

  const itemsClass = itemsCenter ? 'items-center' : 'items-start';

  return (
    <div className={`grid ${gridCols} ${gap} ${itemsClass} ${className}`}>
      {children}
    </div>
  );
};

/**
 * Specialized grid for two-column layouts with order switching
 * Common pattern: image left/right with content switching on mobile
 */
interface TwoColumnGridProps {
  leftContent: React.ReactNode;
  rightContent: React.ReactNode;
  imageOnRight?: boolean;
  gap?: string;
  className?: string;
  verticalAlign?: 'start' | 'center' | 'end';
}

export const TwoColumnGrid: React.FC<TwoColumnGridProps> = ({
  leftContent,
  rightContent,
  imageOnRight = false,
  gap = 'gap-8 md:gap-12',
  className = '',
  verticalAlign = 'center'
}) => {
  const alignmentClass = `items-${verticalAlign}`;
  
  // Determine order classes for responsive behavior
  const leftOrder = imageOnRight ? 'order-2 lg:order-1' : 'order-1 lg:order-1';
  const rightOrder = imageOnRight ? 'order-1 lg:order-2' : 'order-2 lg:order-2';

  return (
    <div className={`grid grid-cols-1 lg:grid-cols-2 ${gap} ${alignmentClass} ${className}`}>
      <div className={leftOrder}>
        {leftContent}
      </div>
      <div className={rightOrder}>
        {rightContent}
      </div>
    </div>
  );
};

export default ResponsiveGrid;