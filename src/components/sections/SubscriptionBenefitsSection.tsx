/**
 * CRAVIES - Subscription Benefits Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Detailed subscription benefits display
 */

import React from 'react';
import Typography from '../ui/Typography';
import Button from '../ui/Button';

interface BenefitStepProps {
  number: string;
  title: string;
  description: string;
  backgroundColor: string;
}

const BenefitStep: React.FC<BenefitStepProps> = ({ 
  number, 
  title, 
  description, 
  backgroundColor 
}) => (
  <div className={`${backgroundColor} text-white p-6 md:p-8 rounded-lg shadow-lg mb-4 md:mb-6`}>
    <div className="flex items-start space-x-4">
      <div className="flex-shrink-0">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-full flex items-center justify-center">
          <Typography variant="h3" className="text-white font-bold text-xl">
            {number}
          </Typography>
        </div>
      </div>
      <div className="flex-1">
        <Typography 
          variant="h3" 
          className="font-display text-lg md:text-xl font-bold text-white mb-2"
        >
          {title}
        </Typography>
        <Typography 
          variant="body" 
          className="text-white/90 leading-relaxed text-sm md:text-base"
        >
          {description}
        </Typography>
      </div>
    </div>
  </div>
);

export const SubscriptionBenefitsSection: React.FC = () => {
  const benefits = [
    {
      number: "1",
      title: "ALWAYS IN YOUR CUPBOARD",
      description: "Because running out of cereal should be illegal. We've got your back (and your breakfast).",
      backgroundColor: "bg-orange-start"
    },
    {
      number: "2",
      title: "CHEAPER, SMARTER, BETTER-LOOKING",
      description: "Get up to 20% off. Yes, twenty. Percent. Off. That's cereal economics.",
      backgroundColor: "bg-action-green"
    },
    {
      number: "3",
      title: "YOU'RE IN CHARGE",
      description: "Pause it. Cancel it. Switch flavors. It bends to your will like a very crunchy servant.",
      backgroundColor: "bg-neutral-orange"
    }
  ];

  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="mx-4 md:mx-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Hero Image */}
          <div className="order-2 lg:order-1 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-orange-start to-orange-end p-4">
                <img
                  src="https://picsum.photos/600/450?random=21"
                  alt="Hands holding yellow bowl with colorful cereal"
                  className="w-full aspect-[4/3] object-cover rounded-xl"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div className="order-1 lg:order-2">
            {/* Title */}
            <Typography 
              variant="h2" 
              className="font-display text-2xl md:text-4xl text-text-dark mb-8 md:mb-12 leading-tight"
            >
              THE CRAVIES SUBSCRIPTION. IT'S KIND OF GENIUS.
            </Typography>
            
            {/* Benefit Steps */}
            <div className="space-y-4 md:space-y-6">
              {benefits.map((benefit, index) => (
                <BenefitStep
                  key={index}
                  number={benefit.number}
                  title={benefit.title}
                  description={benefit.description}
                  backgroundColor={benefit.backgroundColor}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SubscriptionBenefitsSection;