/**
 * Semantic Typography Components
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Replaces 50+ Typography combinations with semantic components
 * Provides consistent styling for headings, body text, and interactive elements
 */

import React from 'react';
import Typography from './Typography';

interface SemanticTypographyProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Semantic typography components that encapsulate the most common text patterns
 * Eliminates repetitive Typography + className combinations across 50+ components
 */

export const SectionHeading: React.FC<SemanticTypographyProps> = ({ 
  children, 
  className = '' 
}) => (
  <Typography 
    variant="h1" 
    className={`font-display text-3xl md:text-5xl lg:text-6xl font-bold text-text-dark text-center mb-8 md:mb-12 ${className}`}
  >
    {children}
  </Typography>
);

export const SubsectionHeading: React.FC<SemanticTypographyProps> = ({ 
  children, 
  className = '' 
}) => (
  <Typography 
    variant="h2" 
    className={`font-display text-2xl md:text-4xl font-bold text-text-dark mb-6 md:mb-8 ${className}`}
  >
    {children}
  </Typography>
);

export const CardTitle: React.FC<SemanticTypographyProps> = ({ 
  children, 
  className = '' 
}) => (
  <Typography 
    variant="h3" 
    className={`font-display text-lg md:text-xl font-bold ${className}`}
  >
    {children}
  </Typography>
);

export const BodyText: React.FC<SemanticTypographyProps> = ({ 
  children, 
  className = '' 
}) => (
  <Typography 
    variant="body" 
    className={`text-sm md:text-base text-text-dark leading-relaxed ${className}`}
  >
    {children}
  </Typography>
);

export const SmallText: React.FC<SemanticTypographyProps> = ({ 
  children, 
  className = '' 
}) => (
  <Typography 
    variant="small" 
    className={`text-xs md:text-sm text-text-dark ${className}`}
  >
    {children}
  </Typography>
);

export const LinkText: React.FC<SemanticTypographyProps & { href?: string }> = ({ 
  children, 
  className = '',
  href
}) => {
  const Component = href ? 'a' : 'span';
  
  return (
    <Component 
      {...(href && { href })}
      className={`text-text-dark hover:text-orange-start transition-colors cursor-pointer ${className}`}
    >
      <Typography variant="small" className="text-sm">
        {children}
      </Typography>
    </Component>
  );
};