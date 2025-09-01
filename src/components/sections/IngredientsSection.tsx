/**
 * CRAVIES - Ingredients Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Natural ingredients showcase with visual patterns
 */

import React from 'react';
import Typography from '../ui/Typography';
import Card from '../ui/Card';

interface IngredientCardProps {
  name: string;
  description: string;
  pattern: 'protein' | 'cocoa' | 'dates' | 'coconut';
}

const IngredientCard: React.FC<IngredientCardProps> = ({ 
  name, 
  description, 
  pattern 
}) => {
  const getPatternBg = (pattern: string) => {
    switch (pattern) {
      case 'protein':
        return 'bg-gradient-to-br from-yellow-200 to-yellow-300';
      case 'cocoa':
        return 'bg-gradient-to-br from-amber-800 to-amber-900';
      case 'dates':
        return 'bg-gradient-to-br from-orange-400 to-orange-500';
      case 'coconut':
        return 'bg-gradient-to-br from-amber-100 to-amber-200';
      default:
        return 'bg-gray-100';
    }
  };

  const getTextColor = (pattern: string) => {
    switch (pattern) {
      case 'protein':
        return 'text-amber-800';
      case 'cocoa':
        return 'text-white';
      case 'dates':
        return 'text-white';
      case 'coconut':
        return 'text-amber-800';
      default:
        return 'text-gray-800';
    }
  };

  return (
    <Card variant="default" className="text-center">
      {/* Ingredient pattern */}
      <div className={`${getPatternBg(pattern)} h-24 md:h-32 rounded-sm mb-4 flex items-center justify-center relative overflow-hidden`}>
        {/* Pattern texture */}
        <div className="absolute inset-0 opacity-60">
          {pattern === 'protein' && (
            // Granular texture for protein
            <div className="grid grid-cols-6 gap-0.5 h-full p-1">
              {Array.from({ length: 48 }, (_, i) => (
                <div key={i} className="bg-yellow-400 rounded-sm"></div>
              ))}
            </div>
          )}
          {pattern === 'cocoa' && (
            // Powder texture for cocoa
            <div className="relative h-full">
              {Array.from({ length: 30 }, (_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-amber-700 rounded-full opacity-80"
                  style={{
                    left: `${Math.random() * 90 + 5}%`,
                    top: `${Math.random() * 90 + 5}%`,
                  }}
                />
              ))}
            </div>
          )}
          {pattern === 'dates' && (
            // Chunky texture for dates
            <div className="relative h-full">
              {Array.from({ length: 15 }, (_, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-2 bg-orange-600 rounded-sm"
                  style={{
                    left: `${Math.random() * 80 + 10}%`,
                    top: `${Math.random() * 80 + 10}%`,
                    transform: `rotate(${Math.random() * 45}deg)`,
                  }}
                />
              ))}
            </div>
          )}
          {pattern === 'coconut' && (
            // Flaky texture for coconut
            <div className="grid grid-cols-8 gap-0.5 h-full p-2">
              {Array.from({ length: 32 }, (_, i) => (
                <div 
                  key={i} 
                  className="bg-white rounded-full opacity-70"
                  style={{ 
                    transform: `scale(${0.5 + Math.random() * 0.5})` 
                  }}
                ></div>
              ))}
            </div>
          )}
        </div>
        
        {/* Ingredient name overlay */}
        <Typography 
          variant="h3" 
          className={`relative z-10 font-display text-sm md:text-base font-bold ${getTextColor(pattern)} tracking-wide`}
        >
          {name}
        </Typography>
      </div>
      
      {/* Description */}
      <Typography 
        variant="body" 
        className="text-xs md:text-sm text-text-dark leading-relaxed px-2"
      >
        {description}
      </Typography>
    </Card>
  );
};

export const IngredientsSection: React.FC = () => {
  const ingredients = [
    {
      name: 'SOY PROTEIN',
      description: 'Plant-based protein that keeps you full and energized all morning.',
      pattern: 'protein' as const,
    },
    {
      name: 'COCOA',
      description: 'Rich, natural cocoa powder for that perfect chocolate taste.',
      pattern: 'cocoa' as const,
    },
    {
      name: 'DATES SYRUP',
      description: 'Natural sweetness from dates - no artificial sugars added.',
      pattern: 'dates' as const,
    },
    {
      name: 'COCONUT FLAKES',
      description: 'Crispy coconut flakes add texture and tropical flavor notes.',
      pattern: 'coconut' as const,
    },
  ];

  return (
    <section className="py-12 md:py-20 bg-primary-yellow">
      <div className="mx-4 md:mx-8">
        {/* Section heading */}
        <div className="text-center mb-8 md:mb-12">
          <Typography 
            variant="h2" 
            className="font-display text-2xl md:text-4xl text-text-dark mb-4"
          >
            MADE WITH HIGH QUALITY,{' '}
            <span className="text-action-green">NATURAL INGREDIENTS</span>
          </Typography>
        </div>

        {/* Ingredients grid - mobile: 2x2, tablet: 2x2, desktop: 4x1 */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {ingredients.map((ingredient, index) => (
            <IngredientCard
              key={index}
              name={ingredient.name}
              description={ingredient.description}
              pattern={ingredient.pattern}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default IngredientsSection;