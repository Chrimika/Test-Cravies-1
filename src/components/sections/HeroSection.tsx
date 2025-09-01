/**
 * CRAVIES - Hero Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Main hero section with headline, benefits, and cereal bowl image
 */

import React from 'react';
import { Link } from 'react-router-dom';
import Typography from '../ui/Typography';
import Button from '../ui/Button';
import HeroBackground from '../ui/HeroBackground';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Content Container */}
      <div className="relative z-10 flex flex-col">
        {/* Hero Content Area */}
        <div className="relative flex-1 flex items-center justify-center pt-16 md:pt-55">
          {/* Hero SVG Background - Only covers content area */}
          <div className="absolute inset-0 w-full h-[57%] md:h-full">
            <HeroBackground />
          </div>
          <div className="relative z-10 w-full text-center px-4 pt-10">
            {/* Main headline */}
            <div className="mb-8">
              {/* First headline container: "TASTES BAD" */}
              <header className="mb-2 md:mb-10">
                <Typography 
                  variant="h1" 
                  className="font-normal text-center uppercase tracking-normal text-[36px] leading-[32px] xs:text-[40px] xs:leading-[36px] sm:text-[44px] sm:leading-[40px] md:text-[60px] md:leading-[54px] lg:text-[80px] lg:leading-[72px] xl:text-[100px] xl:leading-[90px] 2xl:text-[120px] 2xl:leading-[108px]"
                  style={{
                    fontFamily: 'Wosker Demo, Anton, Impact, Arial Black, sans-serif',
                    fontWeight: 'normal',
                    width: '90vw',
                    color: 'var(--color-orange-start)',
                    margin: '0 auto'
                  }}
                >
                  TASTES BAD
                </Typography>
              </header>
              
              {/* Second headline container: "FOR YOU, BUT ISN'T." */}
              <header className="mb-6">
                <Typography 
                  variant="h1" 
                  className="font-display font-normal text-center uppercase tracking-normal text-[36px] leading-[32px] xs:text-[40px] xs:leading-[36px] sm:text-[44px] sm:leading-[40px] md:text-[60px] md:leading-[54px] lg:text-[80px] lg:leading-[72px] xl:text-[100px] xl:leading-[90px] 2xl:text-[120px] 2xl:leading-[108px]"
                  style={{
                    fontFamily: 'Wosker Demo, Anton, Impact, Arial Black, sans-serif',
                    fontWeight: 'normal',
                    width: '85vw',
                    color: 'var(--color-orange-start)',
                    margin: '0 auto'
                  }}
                >
                  FOR YOU, BUT ISN'T.
                </Typography>
              </header>
            </div>
          
            {/* Checkmark benefits */}
            <div className="flex flex-row flex-wrap items-center justify-center space-x-4 md:space-x-8 mb-12">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-text-dark rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <Typography variant="body" className="text-text-dark font-medium text-sm">
                  Zero Sugar
                </Typography>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-text-dark rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <Typography variant="body" className="text-text-dark font-medium text-sm">
                  High in Protein
                </Typography>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-text-dark rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <Typography variant="body" className="text-text-dark font-medium text-sm">
                  Childhood Taste
                </Typography>
              </div>
            </div>
            
            {/* CTA Button */}
            <div className="flex justify-center mb-10">
              <Link to="/product">
                <Button 
                  variant="primary" 
                  size="large"
                  className="text-lg font-bold tracking-wide"
                >
                  DÉCOUVRIR TASTIES
                </Button>
              </Link>
            </div>
            
            {/* Rating */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 mb-2">
              <div className="flex items-center mb-2">
                {[1,2,3,4,5].map((star) => (
                  <span key={star} className="text-action-green text-xl">★</span>
                ))}
              </div>
              <Typography variant="small" className="text-text-dark font-semibold">
                RATED 4.9/5 BY 1,250+ HAPPY CUSTOMERS
              </Typography>
            </div>
          </div>
        </div>
        
        {/* Cereal bowl image - Integrated Hero Element */}
        <div className="relative z-10 py-8 flex justify-center">
          <div className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem]">
            <img
              src="https://picsum.photos/400/400?random=100"
              alt="Yellow bowl filled with chocolate cereal balls and a silver spoon"
              className="w-full h-full object-cover rounded-full shadow-lg"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;