/**
 * CRAVIES - Flavor Selection Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Interactive flavor selection section with card grid
 */

import React, { useState } from 'react';
import Typography from '../ui/Typography';
import Button from '../ui/Button';
import { UniversalCard, getImageByDescription } from '../common';

export const FlavorSelection: React.FC = () => {
  const [selectedFlavor, setSelectedFlavor] = useState<string>('');

  const flavors = [
    {
      id: 'honey-crunch',
      name: 'HONEY\nCRUNCH',
      color: 'bg-neutral-orange',
      textColor: 'text-white',
    },
    {
      id: 'cookies-cream',
      name: 'COOKIES\nN\'CREAM',
      color: 'bg-playful-pink',
      textColor: 'text-white',
    },
    {
      id: 'peanut-crazy',
      name: 'PEANUT\nCRAZY',
      color: 'bg-action-green',
      textColor: 'text-white',
    },
    {
      id: 'choco-boom',
      name: 'CHOCO\nBOOM',
      color: 'bg-primary-yellow',
      textColor: 'text-white',
    },
  ];

  const handleFlavorSelect = (flavorId: string) => {
    setSelectedFlavor(flavorId === selectedFlavor ? '' : flavorId);
  };

  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="mx-4 md:mx-8">
        {/* Section heading */}
        <div className="text-center mb-8 md:mb-12">
          <Typography 
            variant="h2" 
            className="font-display text-2xl md:text-4xl text-text-dark mb-4"
          >
            PICK YOUR FLAVOUR
          </Typography>
        </div>

        {/* Flavor cards grid - mobile first: 2x2, tablet: 2x2, desktop: 4x1 */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12 lg:px-50 xl:px-60">
          {flavors.map((flavor) => (
            <UniversalCard
              key={flavor.id}
              variant="flavor"
              title={flavor.name}
              image={getImageByDescription(flavor.id, 120, 160)}
              imageAlt={`${flavor.name} cereal box`}
              backgroundColor={flavor.color}
              textColor={flavor.textColor}
              isSelected={selectedFlavor === flavor.id}
              onClick={() => handleFlavorSelect(flavor.id)}
              aspectRatio="aspect-[3/4]"
            />
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Button 
            variant="primary" 
            size="large"
            className="px-8 py-4 text-lg font-bold tracking-wide"
            disabled={!selectedFlavor}
          >
            BUILD YOUR BUNDLE
          </Button>
        </div>

        {/* Selection status - mobile helper */}
        {selectedFlavor && (
          <div className="mt-6 text-center">
            <Typography variant="small" className="text-action-green font-semibold">
              {flavors.find(f => f.id === selectedFlavor)?.name} selected! 
              Continue to build your bundle.
            </Typography>
          </div>
        )}
      </div>
    </section>
  );
};

export default FlavorSelection;