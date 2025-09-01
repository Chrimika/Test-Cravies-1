/**
 * CRAVIES - Hero Background SVG Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Hero background SVG pattern component
 */

import React from 'react';

const HeroBackground: React.FC = () => {
  return (
    <svg 
      className="w-full h-full" 
      viewBox="0 0 100 100" 
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Yellow background */}
      <rect x="0" y="0" width="100" height="100" fill="var(--color-primary-yellow)" />
      
      {/* White center rectangle (half width, half height, centered) */}
      <rect x="25" y="25" width="50" height="50" fill="white" />
      
      {/* White bottom rectangle (full width, half height) */}
      <rect x="0" y="50" width="100" height="50" fill="white" />
      
      {/* Left yellow triangle (inverted - points outward) */}
      <polygon points="0,50 12.5,50 0,100" fill="var(--color-primary-yellow)" />
      
      {/* Right yellow triangle (inverted - points outward) */}
      <polygon points="100,50 87.5,50 100,100" fill="var(--color-primary-yellow)" />
    </svg>
  );
};

export default HeroBackground;