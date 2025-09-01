/**
 * CRAVIES - Rating Stars Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Star rating display component
 */

import React from 'react';

interface RatingStarsProps {
  rating: number;
  maxRating?: number;
  size?: 'small' | 'medium' | 'large';
  className?: string;
  showRating?: boolean;
  filledColor?: string;
  emptyColor?: string;
}

const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  maxRating = 5,
  size = 'medium',
  className = '',
  showRating = false,
  filledColor = 'text-primary-yellow',
  emptyColor = 'text-gray-300'
}) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'small':
        return 'text-sm';
      case 'large':
        return 'text-xl';
      default:
        return 'text-lg';
    }
  };

  const stars = Array.from({ length: maxRating }, (_, index) => {
    const isFilled = index < Math.floor(rating);
    const isHalfFilled = index === Math.floor(rating) && rating % 1 !== 0;
    
    return (
      <span 
        key={index} 
        className={`${getSizeClasses()} ${isFilled || isHalfFilled ? filledColor : emptyColor}`}
      >
        ★
      </span>
    );
  });

  return (
    <div className={`flex items-center ${className}`}>
      <div className="flex">
        {stars}
      </div>
      {showRating && (
        <span className="ml-2 text-sm text-gray-600">
          {rating.toFixed(1)}/{maxRating}
        </span>
      )}
    </div>
  );
};

export default RatingStars;