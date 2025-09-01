/**
 * CRAVIES - Comparison Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product comparison table section
 */

import React from 'react';
import { SectionLayout, ResponsiveGrid } from '../layout';
import { SectionHeading, SubsectionHeading, BodyText } from '../ui/SemanticTypography';
import { BuildBundleButton } from '../ui/CTAButton';
import Card from '../ui/Card';

interface ComparisonRowProps {
  feature: string;
  cravies: boolean;
  regular: boolean;
}

const ComparisonRow: React.FC<ComparisonRowProps> = ({ 
  feature, 
  cravies, 
  regular 
}) => (
  <ResponsiveGrid
    columns={{ mobile: 3, tablet: 3, desktop: 3 }}
    gap="gap-4"
    itemsCenter={true}
    className="py-3 border-b border-gray-200 last:border-b-0"
  >
    {/* Feature name */}
    <div className="text-left">
      <BodyText className="font-semibold text-text-dark text-sm md:text-base">
        {feature}
      </BodyText>
    </div>
    
    {/* CRAVIES column */}
    <div className="text-center">
      {cravies ? (
        <div className="w-8 h-8 bg-action-green rounded-full flex items-center justify-center mx-auto">
          <span className="text-white font-bold text-lg">✓</span>
        </div>
      ) : (
        <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mx-auto">
          <span className="text-white font-bold text-lg">✗</span>
        </div>
      )}
    </div>
    
    {/* Regular cereals column */}
    <div className="text-center">
      {regular ? (
        <div className="w-8 h-8 bg-action-green rounded-full flex items-center justify-center mx-auto">
          <span className="text-white font-bold text-lg">✓</span>
        </div>
      ) : (
        <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mx-auto">
          <span className="text-white font-bold text-lg">✗</span>
        </div>
      )}
    </div>
  </ResponsiveGrid>
);

export const ComparisonSection: React.FC = () => {
  const comparisons = [
    { feature: 'PROTEIN', cravies: true, regular: false },
    { feature: 'LOW CARB', cravies: true, regular: false },
    { feature: 'NO ADDED SUGAR', cravies: true, regular: false },
    { feature: 'CALORIES', cravies: true, regular: false },
    { feature: 'NET CARBS', cravies: true, regular: false },
    { feature: 'VITAMINS', cravies: true, regular: true },
  ];

  return (
    <SectionLayout
      backgroundColor="bg-neutral-orange"
      layout="default"
    >
      {/* Section heading */}
      <div className="text-center mb-8 md:mb-12">
        <SectionHeading className="text-white mb-4">
          WE'RE NOT THE SAME AS{' '}
          <span className="text-primary-yellow">REGULAR CEREALS...</span>
        </SectionHeading>
      </div>

        {/* Comparison table */}
        <Card variant="default" className="max-w-4xl mx-auto">
          {/* Table header */}
          <ResponsiveGrid
            columns={{ mobile: 3, tablet: 3, desktop: 3 }}
            gap="gap-4"
            itemsCenter={true}
            className="py-4 border-b-2 border-gray-300 mb-4"
          >
            <div></div>
            <div className="text-center">
              <SubsectionHeading className="text-lg md:text-xl font-bold text-action-green">
                CRAVIES
              </SubsectionHeading>
            </div>
            <div className="text-center">
              <SubsectionHeading className="text-lg md:text-xl font-bold text-gray-600">
                REGULAR CEREALS
              </SubsectionHeading>
            </div>
          </ResponsiveGrid>
          
          {/* Comparison rows */}
          <div className="space-y-0">
            {comparisons.map((comparison, index) => (
              <ComparisonRow
                key={index}
                feature={comparison.feature}
                cravies={comparison.cravies}
                regular={comparison.regular}
              />
            ))}
          </div>
        </Card>

        {/* Bottom CTA */}
        <div className="text-center mt-8 md:mt-12">
          <BodyText className="text-white mb-4 text-lg md:text-xl">
            Ready to make the switch?
          </BodyText>
          <BuildBundleButton className="px-8 py-4 text-lg font-bold tracking-wide" />
        </div>
    </SectionLayout>
  );
};

export default ComparisonSection;