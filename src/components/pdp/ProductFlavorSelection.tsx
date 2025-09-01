/**
 * CRAVIES - Product Flavor Selection Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product flavor selection component
 */

import React, { useState } from 'react';
import Typography from '../ui/Typography';

interface Flavor {
  name: string;
  color: string;
  bestSeller?: boolean;
  selected?: boolean;
}

interface ProductFlavorSelectionProps {
  flavors?: Flavor[];
  onFlavorToggle?: (index: number) => void;
}

const ProductFlavorSelection: React.FC<ProductFlavorSelectionProps> = ({ 
  flavors: propFlavors,
  onFlavorToggle 
}) => {
  const defaultFlavors: Flavor[] = [
    { name: 'CHOCO BOOM', color: 'bg-playful-pink', bestSeller: true, selected: false },
    { name: 'COOKIES & CREAM', color: 'bg-[#87CEEB]', bestSeller: true, selected: false },
    { name: 'PEANUT CRAZY', color: 'bg-neutral-orange', selected: false },
    { name: 'HONEY CRUNCH', color: 'bg-primary-yellow', selected: false }
  ];

  const [flavors, setFlavors] = useState(propFlavors || defaultFlavors);

  const handleFlavorToggle = (index: number) => {
    const updatedFlavors = flavors.map((flavor, i) => 
      i === index ? { ...flavor, selected: !flavor.selected } : flavor
    );
    setFlavors(updatedFlavors);
    onFlavorToggle?.(index);
  };

  return (
    <div className="mb-6">
      <div className="flex items-center mb-4">
        <div className="w-6 h-6 bg-text-dark text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
          2
        </div>
        <Typography variant="h3" className="font-display text-lg font-bold text-text-dark">
          PICK YOUR FLAVOURS
        </Typography>
      </div>

      <div className="space-y-3">
        {flavors.map((flavor, index) => (
          <div 
            key={index} 
            className={`border-2 ${flavor.selected ? 'border-text-black' : 'border-gray-300'} rounded-lg flex items-center justify-between hover:bg-gray-50 cursor-pointer overflow-hidden py-0`}
            onClick={() => handleFlavorToggle(index)}
          >
            <div className="grid w-full grid-cols-[2fr_10fr_1fr] items-center">
              <div 
                className={`w-25 h-25 ${flavor.color} flex items-center justify-center`}
                style={{
                  borderTopLeftRadius: '0.5rem',
                  borderBottomLeftRadius: '0.5rem',
                  borderTopRightRadius: '0',
                  borderBottomRightRadius: '0'
                }}
              >
                <img 
                  src={`https://picsum.photos/60/80?random=${104 + index}`} 
                  alt={flavor.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-4">
                <Typography variant="h3" className="font-display text-sm font-bold text-text-dark">
                  {flavor.name}
                </Typography>
                {flavor.bestSeller && (
                  <span className="bg-orange-start text-white px-2 py-1 rounded-full text-xs font-bold mt-1 inline-block">
                    Best Seller ❤️
                  </span>
                )}
              </div>
            <div className="px-4">
              <button className={`w-10 h-10 ${flavor.selected ? 'bg-action-green' : 'bg-text-dark'} text-white rounded-lg flex items-center justify-center font-bold`}>
                {flavor.selected ? '✓' : '+'}
              </button>
            </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductFlavorSelection;