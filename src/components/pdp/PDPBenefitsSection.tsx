/**
 * CRAVIES - PDP Benefits Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product detail page benefits section
 */

import React from 'react';
import Typography from '../ui/Typography';
import { UniversalCard, getImageBySeed } from '../common';

export const PDPBenefitsSection: React.FC = () => {
  const benefits = [
    {
      title: 'SOY PROTEIN',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      imageAlt: 'Soy protein beans',
      seed: 10
    },
    {
      title: 'CACAO',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      imageAlt: 'Cacao powder',
      seed: 11
    },
    {
      title: 'AGAVE SYRUP',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      imageAlt: 'Agave syrup',
      seed: 12
    },
    {
      title: 'CHICORY INULIN',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      imageAlt: 'Chicory inulin',
      seed: 13
    }
  ];

  return (
    <section className="py-12 md:py-20 bg-primary-yellow">
        {/* Section heading */}
        <div className="text-center mb-8 md:mb-12">
          <Typography 
            variant="h1" 
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-action-green mb-4"
          >
            MADE WITH HIGH QUALITY, NATURAL INGREDIENTS
          </Typography>
        </div>

        {/* Benefits - Mobile Horizontal Scroll, Desktop Grid */}
        <div className="lg:hidden">
          {/* Mobile horizontal scroll */}
          <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4">
            <div className="flex-shrink-0 w-4"></div>
            {benefits.map((benefit, index) => (
              <div key={index} className="flex-shrink-0 w-[200px]">
                <UniversalCard
                  variant="ingredient"
                  title={benefit.title}
                  description={benefit.description}
                  image={getImageBySeed(benefit.seed, 400, 200)}
                  imageAlt={benefit.imageAlt}
                />
              </div>
            ))}
            <div className="flex-shrink-0 w-4"></div>
          </div>
        </div>
        
        {/* Desktop Grid */}
        <div className="hidden lg:grid lg:px-100 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <UniversalCard
              key={index}
              variant="ingredient"
              title={benefit.title}
              description={benefit.description}
              image={getImageBySeed(benefit.seed, 600, 200)}
              imageAlt={benefit.imageAlt}
            />
          ))}
        </div>
    </section>
  );
};

export default PDPBenefitsSection;