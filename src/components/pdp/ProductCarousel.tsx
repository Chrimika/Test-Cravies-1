/**
 * CRAVIES - Product Carousel Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product image carousel component
 */

import React, { useState } from 'react';
import Typography from '../ui/Typography';

interface Product {
  name: string;
  image: string;
}

interface ProductCarouselProps {
  products: Product[];
}

const ProductCarousel: React.FC<ProductCarouselProps> = ({ products }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const currentProduct = products[currentSlide];

  const nutritionBadges = [
    { text: '11-12G\nPROTEIN', color: 'bg-primary-yellow', textColor: 'text-action-green' },
    { text: '0G\nSUGAR', color: 'bg-playful-pink', textColor: 'text-red-800' },
    { text: '8-11G\nNET CARBS', color: 'bg-neutral-orange', textColor: 'text-yellow-500' },
    { text: '4\nTASTY FLAVORS', color: 'bg-action-green', textColor: 'text-purple-600' }
  ];

  return (
    <div className="relative">
      {/* Navigation Arrows - Square Squircles */}
      <button 
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 bg-text-dark rounded-lg flex items-center justify-center text-white hover:bg-gray-700 transition-colors"
        onClick={() => setCurrentSlide(currentSlide > 0 ? currentSlide - 1 : products.length - 1)}
      >
        <span className="text-lg">←</span>
      </button>
      
      <button 
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 bg-text-dark rounded-lg flex items-center justify-center text-white hover:bg-gray-700 transition-colors"
        onClick={() => setCurrentSlide(currentSlide < products.length - 1 ? currentSlide + 1 : 0)}
      >
        <span className="text-lg">→</span>
      </button>

      {/* Stacked Product Boxes */}
      <div className="flex justify-center px-6">
        <div className="relative">
          {/* 4 Stacked Boxes Effect */}
          <div className="relative">
            {/* Back boxes (smaller, offset) */}
            <div className="absolute -left-2 -top-2 w-48 h-72 md:w-90 md:h-120">
              <img 
                src={currentProduct.image} 
                alt={`${currentProduct.name} cereal box`}
                className="w-full h-full object-cover rounded-sm shadow-lg opacity-70"
              />
            </div>
            <div className="absolute -left-4 -top-4 w-48 h-72 md:w-90 md:h-120">
              <img 
                src={currentProduct.image} 
                alt={`${currentProduct.name} cereal box`}
                className="w-full h-full object-cover rounded-sm shadow-lg opacity-50"
              />
            </div>
            <div className="absolute -left-6 -top-6 w-48 h-72 md:w-90 md:h-120">
              <img 
                src={currentProduct.image} 
                alt={`${currentProduct.name} cereal box`}
                className="w-full h-full object-cover rounded-sm shadow-lg opacity-30"
              />
            </div>
            
            {/* Front box (main) */}
            <div className="relative w-48 h-72 md:w-90 md:h-120 z-10">
              <img 
                src={currentProduct.image} 
                alt={`${currentProduct.name} cereal box`}
                className="w-full h-full object-cover rounded-sm shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Feature Badges - Grid of 4 Square Squircles */}
      <div className="grid grid-cols-4 gap-2 mt-6 md:px-30">
        {nutritionBadges.map((badge, index) => (
          <div 
            key={index}
            className={`${badge.color} px-1 py-1 rounded-md shadow-lg text-center aspect-square flex flex-col items-center justify-center`}
          >
            <Typography 
              variant="small" 
              className={`font-display text-[8px] font-bold ${badge.textColor} leading-tight whitespace-pre-line`}
            >
              {badge.text}
            </Typography>
          </div>
        ))}
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center mt-6">
        <div className="bg-white rounded-full px-3 py-1 flex space-x-2">
          {products.map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentSlide ? 'bg-text-black' : 'bg-gray-400'
              }`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCarousel;