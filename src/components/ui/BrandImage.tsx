/**
 * BrandImage Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Standardizes image presentation across 12+ components
 * Eliminates repeated border and styling patterns
 */

import React from 'react';

interface BrandImageProps {
  src: string;
  alt: string;
  aspectRatio?: string;
  rounded?: 'sm' | 'md' | 'lg' | 'xl' | 'full' | 'none';
  border?: boolean;
  className?: string;
  loading?: 'lazy' | 'eager';
}

/**
 * Standardized image component with consistent CRAVIES brand styling
 * Eliminates duplication of image border/styling patterns across 12+ components
 */
export const BrandImage: React.FC<BrandImageProps> = ({
  src,
  alt,
  aspectRatio = 'aspect-auto',
  rounded = 'lg',
  border = true,
  className = '',
  loading = 'lazy'
}) => {
  const borderClasses = border ? 'border-2 border-text-black' : '';
  const roundedClasses = rounded !== 'none' ? `rounded-${rounded}` : '';
  
  return (
    <div className={`${borderClasses} ${roundedClasses} overflow-hidden ${className}`}>
      <img 
        src={src} 
        alt={alt} 
        className={`w-full h-full object-cover ${aspectRatio}`}
        loading={loading}
      />
    </div>
  );
};

export default BrandImage;