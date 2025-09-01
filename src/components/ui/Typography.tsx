/**
 * CRAVIES - Typography Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Base typography component with semantic variants and responsive styling
 */

import React from 'react';

interface TypographyProps {
  children: React.ReactNode;
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'small';
  className?: string;
  as?: React.ElementType;
  style?: React.CSSProperties;
}

export const Typography: React.FC<TypographyProps> = ({
  children,
  variant = 'body',
  className = '',
  as,
  style,
}) => {
  const variants = {
    h1: {
      element: 'h1' as const,
      classes: 'font-display text-3xl md:text-5xl font-bold',
    },
    h2: {
      element: 'h2' as const,
      classes: 'font-display text-2xl md:text-4xl font-bold',
    },
    h3: {
      element: 'h3' as const,
      classes: 'font-display text-xl md:text-2xl font-bold',
    },
    body: {
      element: 'p' as const,
      classes: 'font-body text-sm md:text-base',
    },
    small: {
      element: 'span' as const,
      classes: 'font-body text-xs md:text-sm',
    },
  };

  const { element, classes } = variants[variant];
  const Component = as || element;
  const combinedClasses = `${classes} ${className}`.trim();

  return (
    <Component className={combinedClasses} style={style}>
      {children}
    </Component>
  );
};

export default Typography;