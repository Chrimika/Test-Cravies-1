/**
 * CRAVIES - Product Showcase Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product showcase and presentation section
 */

import React from 'react';
import Typography from '../ui/Typography';
import Button from '../ui/Button';
import Card from '../ui/Card';

interface FeatureProps {
  label: string;
  value: string;
  color: 'protein' | 'carb' | 'sugar' | 'taste';
}

const FeatureBox: React.FC<FeatureProps> = ({ label, value, color }) => {
  const getColorClasses = (color: string) => {
    switch (color) {
      case 'protein':
        return 'bg-action-green text-white';
      case 'carb':
        return 'bg-orange-400 text-white';
      case 'sugar':
        return 'bg-primary-yellow text-text-dark';
      case 'taste':
        return 'bg-playful-pink text-white';
      default:
        return 'bg-gray-100 text-text-dark';
    }
  };

  return (
    <div className={`${getColorClasses(color)} p-3 md:p-4 rounded-lg text-center`}>
      <Typography variant="small" className="font-bold text-xs md:text-sm mb-1">
        {label}
      </Typography>
      <Typography variant="body" className="text-sm md:text-base font-semibold">
        {value}
      </Typography>
    </div>
  );
};

export const ProductShowcaseSection: React.FC = () => {
  const features = [
    {
      label: 'HIGH PROTEIN',
      value: '12g of plant protein per bowl',
      color: 'protein' as const,
    },
    {
      label: 'LOW CARB',
      value: 'Only 5g net carbs per bowl',
      color: 'carb' as const,
    },
    {
      label: 'NO ADDED SUGAR',
      value: '0g sugar - sweetened naturally',
      color: 'sugar' as const,
    },
    {
      label: 'CHILDHOOD TASTE',
      value: 'Nostalgic flavors with a grown-up twist',
      color: 'taste' as const,
    },
  ];

  return (
    <section className="py-12 md:py-20 bg-playful-pink">
      <div className="mx-4 md:mx-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Content side */}
          <div className="order-2 lg:order-1">
            {/* Section heading */}
            <Typography 
              variant="h2" 
              className="font-display text-2xl md:text-4xl text-white mb-6 md:mb-8"
            >
              YOUR FAVOURITE CHILDHOOD CEREAL,{' '}
              <span className="text-primary-yellow">ALL GROWN UP</span>
            </Typography>
            
            {/* Features grid - 2x2 on mobile, 2x2 on desktop */}
            <div className="grid grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8">
              {features.map((feature, index) => (
                <FeatureBox
                  key={index}
                  label={feature.label}
                  value={feature.value}
                  color={feature.color}
                />
              ))}
            </div>
            
            {/* CTA Button */}
            <div className="text-center lg:text-left">
              <Button 
                variant="primary" 
                size="large"
                className="px-8 py-4 text-lg font-bold tracking-wide"
              >
                BUILD YOUR BUNDLE
              </Button>
            </div>
          </div>
          
          {/* Image side */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              {/* Large cereal bowl */}
              <div className="w-full h-full rounded-full bg-gradient-to-br from-primary-yellow to-orange-400 flex items-center justify-center shadow-2xl">
                <div className="w-5/6 h-5/6 rounded-full bg-gradient-to-br from-orange-300 to-orange-400 flex items-center justify-center relative overflow-hidden">
                  {/* Cereal pieces - more detailed */}
                  <div className="absolute inset-4 rounded-full">
                    {Array.from({ length: 25 }, (_, i) => (
                      <div
                        key={i}
                        className="absolute w-3 h-3 md:w-4 md:h-4 bg-orange-800 rounded-full shadow-sm"
                        style={{
                          left: `${Math.random() * 80}%`,
                          top: `${Math.random() * 80}%`,
                          transform: `rotate(${Math.random() * 360}deg)`,
                        }}
                      />
                    ))}
                  </div>
                  
                  {/* Milk splash effect */}
                  <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent rounded-full"></div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary-yellow rounded-full flex items-center justify-center shadow-lg">
                <span className="text-2xl">🥣</span>
              </div>
              
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-action-green rounded-full flex items-center justify-center shadow-lg">
                <span className="text-xl">💪</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcaseSection;