/**
 * CRAVIES - Social Proof Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Testimonials and social proof section with reviews
 */

import React from 'react';
import { SectionLayout } from '../layout';
import { BuildBundleButton } from '../ui/CTAButton';
import { SectionHeading } from '../ui/SemanticTypography';
import { UniversalCard, getImageByDescription } from '../common';

export const SocialProofSection: React.FC = () => {
  const testimonials = [
    {
      name: 'SARAH M.',
      imageDescription: 'Person with glasses smiling',
      rating: 5,
      review: "Didn't expect to fall in love with cereal. But here we are.",
    },
    {
      name: 'JASON R.',
      imageDescription: 'Person holding CRAVIES boxes',
      rating: 5,
      review: "Finally, cereal that doesn't make me feel guilty about my choices.",
    },
    {
      name: 'ALEX M.',
      imageDescription: 'Happy customer with cereal',
      rating: 5,
      review: "It's like nostalgia in a bowl, but without the sugar crash.",
    },
    {
      name: 'EMMA L.',
      imageDescription: 'Smiling customer',
      rating: 5,
      review: "My kids think I'm eating their cereal. I'm not correcting them.",
    },
    {
      name: 'DAVID K.',
      imageDescription: 'Customer enjoying breakfast',
      rating: 5,
      review: "Best subscription decision I've made. Sorry, gym membership.",
    },
    {
      name: 'LISA T.',
      imageDescription: 'Person with curly hair',
      rating: 5,
      review: "Tastes like childhood, fits my adult macros. Win-win.",
    },
  ];

  return (
    <SectionLayout
      backgroundColor="bg-white"
      containerWidth="full"
      layout="full-width"
    >
      {/* Header - Mobile: centered, Desktop: row with space-between */}
      <div className="mb-8 md:mb-12">
        {/* Mobile: centered header */}
        <div className="block md:hidden text-center">
          <SectionHeading className="text-text-dark">
            <span className="block">CEREALS. </span>
            <span className="block">FEELINGS. </span>
            <span className="block">CHAOS.</span>
          </SectionHeading>
        </div>
        
        {/* Desktop: row with space-between */}
        <div className="hidden md:flex items-center justify-between px-4 md:px-6 lg:px-8">
          <SectionHeading className="text-text-dark">
            <span className="inline">CEREALS. </span>
            <span className="inline">FEELINGS. </span>
            <span className="inline">CHAOS.</span>
          </SectionHeading>
          
          <BuildBundleButton 
            variant="secondary"
            className="bg-orange-start text-white px-8 py-4 text-lg font-bold tracking-wide border-2 border-text-black hover:bg-orange-end flex-shrink-0"
          />
        </div>
      </div>

      {/* Testimonials horizontal scroll - left placeholder for padding simulation */}
      <div className="overflow-x-auto scrollbar-hide mb-8 md:mb-12">
        <div className="flex gap-6">
          {/* Left placeholder for padding simulation */}
          <div className="flex-shrink-0 w-4 md:w-6 lg:w-8"></div>
          {testimonials.map((testimonial, index) => (
            <UniversalCard
              key={index}
              variant="testimonial"
              title={testimonial.name}
              description={testimonial.review}
              image={getImageByDescription(testimonial.imageDescription, 200, 250)}
              imageAlt={testimonial.imageDescription}
              rating={testimonial.rating}
              verified={true}
              className="md:flex-col w-[240px]"
            />
          ))}
        </div>
      </div>
      
      {/* CTA Button - Mobile only (desktop has it in header) */}
      <div className="block md:hidden text-center">
        <BuildBundleButton 
          variant="secondary"
          className="bg-orange-start text-white px-8 py-4 text-lg font-bold tracking-wide border-2 border-text-black hover:bg-orange-end"
        />
      </div>
    </SectionLayout>
  );
};

export default SocialProofSection;