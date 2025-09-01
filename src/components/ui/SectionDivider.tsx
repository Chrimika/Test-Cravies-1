/**
 * CRAVIES - Section Divider Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Full-width black line divider for separating sections
 */

import React from 'react';

interface SectionDividerProps {
  className?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({ 
  className = '' 
}) => {
  return (
    <div className={`w-full h-px bg-text-black ${className}`} />
  );
};

export default SectionDivider;