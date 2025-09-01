/**
 * CRAVIES - PDP Subscription Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product detail page subscription section
 */

import React from 'react';
import Typography from '../ui/Typography';
import { SubscriptionBenefit } from '../common';

export const PDPSubscriptionSection: React.FC = () => {
  const benefits = [
    {
      title: 'HIGH PROTEIN',
      description: '12g of plant protein per bowl',
      titleColor: 'text-action-green'
    },
    {
      title: 'LOW CARB',
      description: 'Only 7-8g of net carbs per bowl',
      titleColor: 'text-neutral-orange'
    },
    {
      title: 'NO ADDED SUGAR',
      description: '0g sugar - sweetened naturally',
      titleColor: 'text-primary-yellow'
    },
    {
      title: 'CHILDHOOD TASTE',
      description: 'Childhood taste with a grown-up reboot',
      titleColor: 'text-orange-start'
    }
  ];

  return (
    <section className="py-12 md:py-20 bg-playful-pink"> {/* Pink background */}
      <div className="container-mobile">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          
          {/* Left Column - Image */}
          <div className="order-1 lg:order-1">
            <div className="border-2 border-text-black rounded-lg overflow-hidden bg-white">
              <img
                src="https://picsum.photos/500/600?random=300"
                alt="CRAVIES cereal bowl lifestyle image"
                className="w-full h-full object-cover rounded-md"
                loading="lazy"
              />
            </div>
          </div>
          
          {/* Right Column - Text and Cards */}
          <div className="order-2 lg:order-2">
            {/* Section heading */}
            <div className="mb-8">
              <Typography 
                variant="h1" 
                className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text-dark mb-4"
              >
                YOUR FAVORITE CHILDHOOD CEREAL, ALL GROWN UP
              </Typography>
            </div>
            
            {/* Benefit cards in column */}
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <SubscriptionBenefit
                  key={index}
                  title={benefit.title}
                  description={benefit.description}
                  titleColor={benefit.titleColor}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PDPSubscriptionSection;