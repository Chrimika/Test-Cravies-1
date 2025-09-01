/**
 * SectionLayout Component - Universal Section Wrapper
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Eliminates duplicate section patterns across 8+ components
 * Provides consistent backgrounds, padding, titles, and CTA placement
 */

import React from 'react';
import { SectionHeading, SubsectionHeading } from '../ui/SemanticTypography';
import { Button } from '../ui';

interface SectionLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  backgroundColor?: string;
  showCTA?: boolean;
  ctaText?: string;
  ctaOnClick?: () => void;
  containerWidth?: '90%' | '95%' | 'full' | 'container-mobile';
  layout?: 'default' | 'centered' | 'full-width';
  padding?: string;
  titleVariant?: 'section' | 'subsection';
  titleColor?: string;
  titleClassName?: string;
}

/**
 * Universal section layout component that eliminates duplicate section patterns
 * Found in 8+ components: HeroSection, FlavorSelection, BenefitsSection, etc.
 * 
 * Provides consistent:
 * - Background colors and padding
 * - Title/subtitle layouts  
 * - Container widths and responsive behavior
 * - CTA button placement
 */
export const SectionLayout: React.FC<SectionLayoutProps> = ({
  children,
  title,
  subtitle,
  backgroundColor = 'bg-white',
  showCTA = false,
  ctaText = 'BUILD YOUR BUNDLE',
  ctaOnClick,
  containerWidth = 'container-mobile',
  layout = 'default',
  padding = 'py-12 md:py-20',
  titleVariant = 'section',
  titleColor = 'text-text-dark',
  titleClassName = ''
}) => {
  // Container width classes
  const containerClasses = {
    '90%': 'w-[90%] mx-auto',
    '95%': 'w-[95%] mx-auto', 
    'full': 'w-full',
    'container-mobile': 'container-mobile'
  };

  // Layout-specific classes
  const layoutClasses = {
    'default': 'mx-4 md:mx-8',
    'centered': 'text-center',
    'full-width': 'w-full px-0'
  };

  const TitleComponent = titleVariant === 'section' ? SectionHeading : SubsectionHeading;

  return (
    <section className={`${backgroundColor} ${padding} w-full`}>
      <div className={`${containerClasses[containerWidth]} ${layoutClasses[layout]}`}>
        {/* Section Title */}
        {title && (
          <div className={containerWidth === '95%' ? 'w-[95%] mx-auto mb-8 md:mb-12' : 'mb-8 md:mb-12'}>
            <TitleComponent className={`${titleColor} ${titleClassName}`}>
              {title}
            </TitleComponent>
            
            {/* Subtitle */}
            {subtitle && (
              <div className="mt-4 text-center">
                <p className="text-lg md:text-xl text-text-dark/80">
                  {subtitle}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Main Content */}
        <div className="relative">
          {children}
        </div>

        {/* CTA Button */}
        {showCTA && (
          <div className="flex justify-center mt-8 md:mt-12">
            <Button 
              variant="primary"
              size="large"
              onClick={ctaOnClick}
              className="bg-action-green hover:bg-green-600"
            >
              {ctaText}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default SectionLayout;