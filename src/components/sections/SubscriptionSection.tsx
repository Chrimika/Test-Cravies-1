/**
 * CRAVIES - Subscription Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Subscription benefits section with numbered benefits
 */

import React from 'react';
import { SubscriptionBenefit } from '../common';
import { BrandImage, SubsectionHeading } from '../ui';

export const SubscriptionSection: React.FC = () => {
  const benefits = [
    {
      step: '1',
      title: 'ALWAYS IN YOUR CUPBOARD',
      description: 'Because running out of cereal should be illegal. We\'ve got your back (and your breakfast).',
      bgColor: 'bg-orange-start' // Orange
    },
    {
      step: '2',
      title: 'CHEAPER, SMARTER, BETTER-LOOKING',
      description: 'Get up to 20% off. Yes, twenty. Percent. Off. That\'s cereal economics.',
      bgColor: 'bg-action-green' // Green
    },
    {
      step: '3',
      title: 'YOU\'RE IN CHARGE',
      description: 'Pause it. Cancel it. Switch flavors. It bends to your will like a very crunchy servant.',
      bgColor: 'bg-yellow-600' // Brown/Gold
    },
  ];

  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="mx-4 md:mx-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start lg:px-80 px-0">
          {/* Image side - Desktop left, Mobile top */}
          <div className="order-1 lg:order-1">
            <BrandImage
              src="https://picsum.photos/400/500?random=30"
              alt="Person holding yellow bowl with cereal"
              aspectRatio="aspect-[6/8]"
            />
          </div>
          
          {/* Content side - Desktop right, Mobile bottom */}
          <div className="order-2 lg:order-2">
            {/* Section heading */}
            <SubsectionHeading>
              THE CRAVIES SUBSCRIPTION. IT'S KIND OF GENIUS.
            </SubsectionHeading>
            
            {/* Benefit cards */}
            <div className="space-y-4 md:space-y-6">
              {benefits.map((benefit) => (
                <SubscriptionBenefit
                  key={benefit.step}
                  step={benefit.step}
                  title={benefit.title}
                  description={benefit.description}
                  bgColor={benefit.bgColor}
                  variant="numbered"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SubscriptionSection;