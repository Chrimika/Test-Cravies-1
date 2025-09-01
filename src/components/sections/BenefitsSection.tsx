/**
 * CRAVIES - Benefits Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Benefits showcase section with cards and CTA
 */

import React from 'react';
import { SectionLayout } from '../layout';
import { BuildBundleButton } from '../ui/CTAButton';
import { UniversalCard, getImageByDescription } from '../common';

export const BenefitsSection: React.FC = () => {
  const benefits = [
    {
      title: 'HIGH PROTEIN',
      subtitle: 'With 11g per bowl',
      bullets: [
        'Feel fuller for longer.',
        'Build lean muscle.',
        'Less snacking.',
        'Improved metabolism.'
      ],
      imagePlaceholder: 'INGREDIENT IMAGE',
      imageAlt: 'Protein-rich soybeans/nuts'
    },
    {
      title: 'LOW CARB',
      subtitle: 'Just 5g net carbs',
      bullets: [
        'Say goodbye to sugar crashes.',
        'More focus.',
        'Fewer calories.',
        'Sustained energy.'
      ],
      imagePlaceholder: 'INGREDIENT IMAGE',
      imageAlt: 'Low-carb cocoa powder'
    },
    {
      title: 'ZERO SUGAR',
      subtitle: 'Yes, zero grams!',
      bullets: [
        'Say goodbye to sugar crashes.',
        'More focus.',
        'Fewer calories.',
        'Sustained energy.'
      ],
      imagePlaceholder: 'INGREDIENT IMAGE',
      imageAlt: 'Natural sweetener ingredients'
    },
  ];

  return (
    <SectionLayout
      title="SO WHY CRAVIES?"
      backgroundColor="bg-orange-end"
      containerWidth="90%"
      layout="centered"
      titleColor="text-white"
    >

      {/* Mobile: Horizontal scroll, Desktop: 3-column grid */}
      <div className="mb-8 md:mb-12">
        {/* Mobile horizontal scroll - goes to edge, desktop stays contained */}
        <div className="md:hidden overflow-x-auto scrollbar-hide py-8 -mx-4">
          <div className="flex gap-8 px-4" style={{ scrollSnapType: 'x mandatory' }}>
              {benefits.map((benefit, index) => {
                const rotations = ['-rotate-[2deg]', 'rotate-[2deg]', '-rotate-[2deg]'];
                return (
                  <div key={index} className="flex-shrink-0 w-[240px]" style={{ scrollSnapAlign: 'start' }}>
                    <UniversalCard
                      variant="benefit"
                      title={benefit.title}
                      subtitle={benefit.subtitle}
                      bullets={benefit.bullets}
                      image={getImageByDescription(benefit.imageAlt, 400, 200)}
                      imageAlt={benefit.imageAlt}
                      rotation={rotations[index]}
                    />
                  </div>
                );
              })}
            </div>
          </div>

        {/* Desktop grid - centered without container margins */}
        <div className="hidden md:flex md:justify-center md:gap-8 lg:gap-10">
            {benefits.map((benefit, index) => {
              const rotations = ['-rotate-[2deg]', 'rotate-[2deg]', '-rotate-[2deg]'];
              return (
                <div key={index} className="w-[300px]">
                  <UniversalCard
                    variant="benefit"
                    title={benefit.title}
                    subtitle={benefit.subtitle}
                    bullets={benefit.bullets}
                    image={getImageByDescription(benefit.imageAlt, 400, 200)}
                    imageAlt={benefit.imageAlt}
                    rotation={rotations[index]}
                  />
                </div>
              );
            })}
          </div>
        </div>

      {/* CTA Button - centered without container margins */}
      <div className="text-center">
        <BuildBundleButton className="px-8 py-4 text-lg font-bold tracking-wide" />
      </div>
    </SectionLayout>
  );
};

export default BenefitsSection;