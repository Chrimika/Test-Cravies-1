/**
 * CRAVIES - Flavor Selection Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product flavor selection section
 */

import React from 'react';
import Typography from '../ui/Typography';
import Button from '../ui/Button';

interface FlavorOption {
  id: string;
  name: string;
  image: string;
  bestSeller?: boolean;
}

interface FlavorSelectionSectionProps {
  selectedFlavors: string[];
  onFlavorToggle: (flavorId: string) => void;
}

const FlavorSelectionSection: React.FC<FlavorSelectionSectionProps> = ({
  selectedFlavors,
  onFlavorToggle
}) => {
  const flavorOptions: FlavorOption[] = [
    {
      id: 'choco-boom',
      name: 'CHOCO BOOM',
      image: 'https://picsum.photos/80/80?random=201',
      bestSeller: true
    },
    {
      id: 'cookies-cream',
      name: 'COOKIES & CREAM', 
      image: 'https://picsum.photos/80/80?random=202',
      bestSeller: true
    },
    {
      id: 'peanut-crazy',
      name: 'PEANUT CRAZY',
      image: 'https://picsum.photos/80/80?random=203'
    },
    {
      id: 'honey-crunch',
      name: 'HONEY CRUNCH',
      image: 'https://picsum.photos/80/80?random=204'
    }
  ];

  return (
    <section className="bg-gray-50 py-8 md:py-12">
      <div className="container-mobile">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-8 h-8 bg-text-dark rounded-full flex items-center justify-center">
            <Typography variant="small" className="text-white font-bold">
              2
            </Typography>
          </div>
          <Typography 
            variant="h2" 
            className="font-display text-2xl md:text-3xl font-bold text-text-dark"
          >
            PICK YOUR FLAVOURS
          </Typography>
        </div>

        {/* Flavor Options */}
        <div className="space-y-4">
          {flavorOptions.map((flavor) => {
            const isSelected = selectedFlavors.includes(flavor.id);
            
            return (
              <div
                key={flavor.id}
                className="bg-white border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
              >
                {/* 1-2-1 Grid Layout */}
                <div className="grid grid-cols-[1fr_2fr_1fr] items-center gap-4">
                  {/* Column 1 - Empty spacer for alignment */}
                  <div></div>

                  {/* Column 2 - Flavor info (image + details) */}
                  <div className="flex items-center gap-4 justify-center">
                    {/* Flavor image */}
                    <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                      <img 
                        src={flavor.image}
                        alt={flavor.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Flavor details */}
                    <div>
                      <Typography variant="body" className="font-bold text-text-dark text-sm">
                        {flavor.name}
                      </Typography>
                      {flavor.bestSeller && (
                        <div className="mt-1">
                          <span className="bg-neutral-orange text-white px-2 py-1 rounded-full text-xs font-bold">
                            Best Seller ❤️
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Column 3 - Add button */}
                  <div className="flex justify-end">
                    <Button
                      variant={isSelected ? 'icon' : 'dark'}
                      size="icon"
                      onClick={() => onFlavorToggle(flavor.id)}
                    >
                      {isSelected ? '−' : '+'}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected flavors summary */}
        {selectedFlavors.length > 0 && (
          <div className="mt-6 p-4 bg-action-green/10 border border-action-green/20 rounded-lg">
            <Typography variant="body" className="text-action-green font-bold text-sm">
              {selectedFlavors.length} flavor{selectedFlavors.length !== 1 ? 's' : ''} selected
            </Typography>
          </div>
        )}
      </div>
    </section>
  );
};

export default FlavorSelectionSection;