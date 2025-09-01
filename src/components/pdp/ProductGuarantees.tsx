/**
 * CRAVIES - Product Guarantees Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product guarantees and assurances component
 */

import React from 'react';
import Typography from '../ui/Typography';

interface GuaranteeBadge {
  image: string;
  text: string;
  hasVideo?: boolean;
  playIcon?: React.ReactNode;
}

interface ProductGuaranteesProps {
  badges?: GuaranteeBadge[];
}

const ProductGuarantees: React.FC<ProductGuaranteesProps> = ({ badges: propBadges }) => {
  const defaultBadges: GuaranteeBadge[] = [
    { 
      image: 'https://picsum.photos/120/120?random=200',
      text: 'WATCH VIDEO', 
      hasVideo: true,
      playIcon: (
        <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z"/>
        </svg>
      )
    },
    { 
      image: 'https://picsum.photos/120/120?random=200',
      text: 'WATCH VIDEO', 
      hasVideo: true,
      playIcon: (
        <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z"/>
        </svg>
      )
    },
    { 
      image: 'https://picsum.photos/120/120?random=200',
      text: 'WATCH VIDEO', 
      hasVideo: true,
      playIcon: (
        <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z"/>
        </svg>
      )
    }
  ];

  const badges = propBadges || defaultBadges;

  return (
    <div className="flex justify-center space-x-6 mb-6">
      {badges.map((badge, index) => (
        <div key={index} className="flex flex-col w-full items-center">
          <div className={`${badge.hasVideo ? 'w-20 h-20' : 'w-16 h-16'} border-2 border-text-black rounded-full p-1 flex items-center justify-center mb-2 relative cursor-pointer hover:bg-gray-50 transition-colors overflow-hidden ${!badge.hasVideo ? 'bg-white' : ''}`}>
            <img 
              src={badge.image} 
              alt="Video thumbnail" 
              className="w-full h-full object-cover rounded-full"
            />
            {badge.hasVideo && (
              <div className="absolute inset-0 flex items-center justify-center">
                {badge.playIcon}
              </div>
            )}
          </div>
          <Typography variant="small" className="text-text-dark text-xs font-medium text-center">
            {badge.text}
          </Typography>
        </div>
      ))}
    </div>
  );
};

export default ProductGuarantees;