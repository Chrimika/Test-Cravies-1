/**
 * CRAVIES - Pack Selection Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product pack size selection section
 */

import React from 'react';
import Typography from '../ui/Typography';

interface PackOption {
  size: '4-box' | '6-box' | '8-box';
  originalPrice: string;
  salePrice: string;
  discount: string;
  recommended?: boolean;
}

interface PackSelectionSectionProps {
  selectedPack: '4-box' | '6-box' | '8-box' | null;
  onPackSelect: (packSize: '4-box' | '6-box' | '8-box') => void;
}

const PackSelectionSection: React.FC<PackSelectionSectionProps> = ({
  selectedPack,
  onPackSelect
}) => {
  const packOptions: PackOption[] = [
    {
      size: '4-box',
      originalPrice: '68,00€',
      salePrice: '34€',
      discount: '-50%'
    },
    {
      size: '6-box',
      originalPrice: '68,00€',
      salePrice: '34€',
      discount: '-50%',
      recommended: true
    },
    {
      size: '8-box',
      originalPrice: '68,00€',
      salePrice: '34€',
      discount: '-50%'
    }
  ];

  return (
    <section className="bg-white py-8 md:py-12">
      <div className="container-mobile">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-8 h-8 bg-text-dark rounded-full flex items-center justify-center">
            <Typography variant="small" className="text-white font-bold">
              1
            </Typography>
          </div>
          <Typography 
            variant="h2" 
            className="font-display text-2xl md:text-3xl font-bold text-text-dark"
          >
            PICK YOUR PACK
          </Typography>
        </div>

        {/* Subtitle */}
        <div className="mb-8">
          <Typography variant="body" className="text-text-dark text-sm">
            ⭐⭐⭐⭐⭐ RATED 4.8/5 BY 1200+ HAPPY CUSTOMERS
          </Typography>
          <Typography variant="h3" className="font-display text-xl md:text-2xl font-bold text-text-dark mt-2">
            VARIETY PACK
          </Typography>
          <Typography variant="body" className="text-text-dark text-sm mt-1">
            The kids love cereals you loved as a kid, but then grew a healthy sidekick - some great taste, none of the junk.
          </Typography>
        </div>

        {/* Pack Options */}
        <div className="space-y-4">
          {packOptions.map((option) => (
            <div
              key={option.size}
              className={`relative border-2 rounded-lg p-4 cursor-pointer transition-all ${
                selectedPack === option.size
                  ? 'border-action-green bg-action-green/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => onPackSelect(option.size)}
            >
              {/* Recommended Badge */}
              {option.recommended && (
                <div className="absolute -top-2 left-4 bg-neutral-orange px-3 py-1 rounded-full">
                  <Typography variant="small" className="text-white text-xs font-bold">
                    RECOMMENDED
                  </Typography>
                </div>
              )}

              {/* 1-2-1 Grid Layout */}
              <div className="grid grid-cols-[1fr_2fr_1fr] items-center gap-4">
                {/* Column 1 - Radio button */}
                <div className="flex justify-center">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selectedPack === option.size
                      ? 'border-action-green bg-action-green'
                      : 'border-gray-300'
                  }`}>
                    {selectedPack === option.size && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                </div>

                {/* Column 2 - Pack info (image + details) */}
                <div className="flex items-center gap-4 justify-center">
                  {/* Pack image */}
                  <div className="w-12 h-16 bg-gray-100 rounded flex items-center justify-center">
                    <img 
                      src={`https://picsum.photos/48/64?random=${option.size === '4-box' ? '101' : option.size === '6-box' ? '102' : '103'}`}
                      alt={`${option.size} pack`}
                      className="w-full h-full object-cover rounded"
                    />
                  </div>

                  {/* Pack details */}
                  <div>
                    <Typography variant="body" className="font-bold text-text-dark text-sm">
                      {option.size.toUpperCase()} PACK
                    </Typography>
                    <Typography variant="small" className="text-gray-600 text-xs">
                      {option.size === '4-box' ? '4 servings' : option.size === '6-box' ? '6 servings' : '8 servings'}
                    </Typography>
                  </div>
                </div>

                {/* Column 3 - Pricing */}
                <div className="text-right">
                  <div className="flex items-center gap-2 justify-end">
                    <Typography variant="small" className="text-gray-400 line-through text-xs">
                      {option.originalPrice}
                    </Typography>
                    <Typography variant="body" className="font-bold text-text-dark">
                      {option.salePrice}
                    </Typography>
                    <div className="bg-action-green text-white px-2 py-1 rounded text-xs font-bold">
                      {option.discount}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PackSelectionSection;