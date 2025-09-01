/**
 * CRAVIES - Founders Message Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Founders message section with image and content
 */

import React from 'react';
import { SectionLayout, TwoColumnGrid } from '../layout';
import { BrandImage } from '../ui/BrandImage';
import { BuildBundleButton } from '../ui/CTAButton';
import { SectionHeading, BodyText, SmallText } from '../ui/SemanticTypography';

export const FoundersMessageSection: React.FC = () => {
  return (
    <SectionLayout
      backgroundColor="bg-playful-pink"
      layout="default"
    >
        <TwoColumnGrid
          imageOnRight={true}
          gap="gap-8 md:gap-12"
          verticalAlign="start"
          leftContent={
            <div className="text-center md:text-left">
              {/* Section label */}
              <SmallText className="text-text-dark font-bold mb-2 tracking-wider uppercase">
                FOUNDERS MSG
              </SmallText>
              
              {/* Main headline */}
              <SectionHeading className="text-text-dark md:text-left leading-tight">
                MISS YOUR<br />
                CHILDHOOD CEREAL?
              </SectionHeading>
              
              {/* Founder's message */}
              <div className="space-y-2 mb-6 md:mb-8">
                <BodyText className="text-text-dark">We loved cereal as kids.</BodyText>
                <BodyText className="text-text-dark">But let's be honest — it was mostly sugar in a bowl.</BodyText>
                <BodyText className="text-text-dark">Then we tried the "healthy" stuff.</BodyText>
                <BodyText className="text-text-dark">Tasted like sadness.</BodyText>
                <BodyText className="text-text-dark">So we made Cravies.</BodyText>
                <BodyText className="text-text-dark">All the taste, none of the junk.</BodyText>
                <BodyText className="text-text-dark">Childhood vibes. Adult nutrition.</BodyText>
              </div>
              
              {/* Signature */}
              <BodyText className="text-text-dark font-extrabold text-lg mb-6 md:mb-8">
                — ALEX, FOUNDER OF CRAVIES
              </BodyText>
              
              {/* CTA Button */}
              <BuildBundleButton className="px-8 py-4 text-lg font-bold tracking-wide" />
            </div>
          }
          rightContent={
            <BrandImage
              src="https://picsum.photos/600/600?random=20"
              alt="Person in yellow hoodie eating cereal from yellow bowl"
              aspectRatio="aspect-square"
              rounded="lg"
              loading="lazy"
            />
          }
        />
    </SectionLayout>
  );
};

export default FoundersMessageSection;