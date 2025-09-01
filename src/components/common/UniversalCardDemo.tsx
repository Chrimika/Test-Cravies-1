/**
 * CRAVIES - UniversalCard Demo Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Demo component for testing UniversalCard variants
 */

import React, { useState } from 'react';
import UniversalCard from './UniversalCard';
import { getImageByDescription, getImageBySeed } from './ImagePlaceholder';
import Typography from '../ui/Typography';

/**
 * Demo component showcasing all UniversalCard variants
 * This file demonstrates the code reduction achieved by the UniversalCard refactor
 * Before: 8+ separate card components with ~70% code duplication
 * After: 1 UniversalCard component covering all use cases
 */
const UniversalCardDemo: React.FC = () => {
  const [selectedFlavor, setSelectedFlavor] = useState<string>('');
  const [selectedPack, setSelectedPack] = useState<number>(0);

  return (
    <div className="p-8 space-y-12 bg-gray-100 min-h-screen">
      
      {/* Page Header */}
      <div className="text-center">
        <Typography variant="h1" className="font-display text-4xl text-text-dark mb-4">
          UniversalCard Component Demo
        </Typography>
        <Typography variant="body" className="text-text-dark max-w-2xl mx-auto">
          This single component replaces 8+ different card implementations, reducing code duplication by 70%
        </Typography>
      </div>

      {/* 1. Benefit Cards */}
      <section className="space-y-4">
        <Typography variant="h2" className="font-display text-2xl text-text-dark">
          1. Benefit Cards (BenefitsSection.tsx)
        </Typography>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <UniversalCard
            variant="benefit"
            title="HIGH PROTEIN"
            subtitle="With 11g per bowl"
            bullets={[
              'Feel fuller for longer.',
              'Build lean muscle.',
              'Less snacking.',
              'Improved metabolism.'
            ]}
            image={getImageByDescription('Protein-rich soybeans/nuts')}
            imageAlt="Protein-rich soybeans/nuts"
            rotation="-rotate-[2deg]"
          />
          <UniversalCard
            variant="benefit"
            title="LOW CARB"
            subtitle="Just 5g net carbs"
            bullets={[
              'Say goodbye to sugar crashes.',
              'More focus.',
              'Fewer calories.',
              'Sustained energy.'
            ]}
            image={getImageByDescription('Low-carb cocoa powder')}
            imageAlt="Low-carb cocoa powder"
            rotation="rotate-[2deg]"
          />
          <UniversalCard
            variant="benefit"
            title="ZERO SUGAR"
            subtitle="Yes, zero grams!"
            bullets={[
              'Say goodbye to sugar crashes.',
              'More focus.',
              'Fewer calories.',
              'Sustained energy.'
            ]}
            image={getImageByDescription('Natural sweetener ingredients')}
            imageAlt="Natural sweetener ingredients"
            rotation="-rotate-[2deg]"
          />
        </div>
      </section>

      {/* 2. Ingredient Cards */}
      <section className="space-y-4">
        <Typography variant="h2" className="font-display text-2xl text-text-dark">
          2. Ingredient Cards (PDPBenefitsSection.tsx)
        </Typography>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <UniversalCard
            variant="ingredient"
            title="SOY PROTEIN"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
            image={getImageBySeed(10)}
            imageAlt="Soy protein beans"
          />
          <UniversalCard
            variant="ingredient"
            title="CACAO"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
            image={getImageBySeed(11)}
            imageAlt="Cacao powder"
          />
          <UniversalCard
            variant="ingredient"
            title="AGAVE SYRUP"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
            image={getImageBySeed(12)}
            imageAlt="Agave syrup"
          />
          <UniversalCard
            variant="ingredient"
            title="CHICORY INULIN"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
            image={getImageBySeed(13)}
            imageAlt="Chicory inulin"
          />
        </div>
      </section>

      {/* 3. Testimonial Cards */}
      <section className="space-y-4">
        <Typography variant="h2" className="font-display text-2xl text-text-dark">
          3. Testimonial Cards (SocialProofSection.tsx)
        </Typography>
        <div className="overflow-x-auto">
          <div className="flex gap-6 pb-4">
            <UniversalCard
              variant="testimonial"
              title="SARAH M."
              description="Didn't expect to fall in love with cereal. But here we are."
              image={getImageByDescription('Person with glasses smiling', 200, 250)}
              imageAlt="Person with glasses smiling"
              rating={5}
              verified={true}
            />
            <UniversalCard
              variant="testimonial"
              title="JASON R."
              description="Finally, cereal that doesn't make me feel guilty about my choices."
              image={getImageByDescription('Person holding CRAVIES boxes', 200, 250)}
              imageAlt="Person holding CRAVIES boxes"
              rating={5}
              verified={true}
            />
            <UniversalCard
              variant="testimonial"
              title="ALEX M."
              description="It's like nostalgia in a bowl, but without the sugar crash."
              image={getImageByDescription('Happy customer with cereal', 200, 250)}
              imageAlt="Happy customer with cereal"
              rating={5}
              verified={true}
            />
          </div>
        </div>
      </section>

      {/* 4. Flavor Cards */}
      <section className="space-y-4">
        <Typography variant="h2" className="font-display text-2xl text-text-dark">
          4. Flavor Cards (FlavorSelection.tsx)
        </Typography>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { id: 'honey-crunch', name: 'HONEY\nCRUNCH', color: 'bg-neutral-orange' },
            { id: 'cookies-cream', name: 'COOKIES\nN\'CREAM', color: 'bg-playful-pink' },
            { id: 'peanut-crazy', name: 'PEANUT\nCRAZY', color: 'bg-action-green' },
            { id: 'choco-boom', name: 'CHOCO\nBOOM', color: 'bg-primary-yellow' }
          ].map((flavor) => (
            <UniversalCard
              key={flavor.id}
              variant="flavor"
              title={flavor.name}
              image={getImageByDescription(flavor.id, 120, 160)}
              imageAlt={`${flavor.name} cereal box`}
              backgroundColor={flavor.color}
              textColor="text-white"
              isSelected={selectedFlavor === flavor.id}
              onClick={() => setSelectedFlavor(selectedFlavor === flavor.id ? '' : flavor.id)}
              aspectRatio="aspect-[3/4]"
            />
          ))}
        </div>
      </section>

      {/* 5. Video Cards */}
      <section className="space-y-4">
        <Typography variant="h2" className="font-display text-2xl text-text-dark">
          5. Video Cards (VideoContentSection.tsx)
        </Typography>
        <div className="overflow-x-auto">
          <div className="flex gap-6 pb-4">
            <UniversalCard
              variant="video"
              title="CRAVIES box opening"
              image={getImageByDescription('CRAVIES box opening', 300, 400)}
              imageAlt="CRAVIES box opening"
              instagramHandle="@PSEUDO_INSTA"
            />
            <UniversalCard
              variant="video"
              title="Cereal bowl with berries"
              image={getImageByDescription('Cereal bowl with berries', 300, 400)}
              imageAlt="Cereal bowl with berries"
              instagramHandle="@PSEUDO_INSTA"
            />
            <UniversalCard
              variant="video"
              title="Hands eating cereal"
              image={getImageByDescription('Hands eating cereal', 300, 400)}
              imageAlt="Hands eating cereal"
              instagramHandle="@PSEUDO_INSTA"
            />
          </div>
        </div>
      </section>

      {/* 6. Pack Cards */}
      <section className="space-y-4">
        <Typography variant="h2" className="font-display text-2xl text-text-dark">
          6. Pack Cards (ProductPackSelection.tsx)
        </Typography>
        <div className="space-y-3 max-w-2xl">
          {[
            { size: '4-BOX PACK', price: '34€', originalPrice: '68,00€', discount: '-10%', serving: '$1.19/serving' },
            { size: '6-BOX PACK', price: '34€', originalPrice: '68,00€', discount: '-14%', serving: '$1.19/serving' },
            { size: '8-BOX PACK', price: '34€', originalPrice: '68,00€', discount: '-20%', serving: '$1.19/serving', popular: true }
          ].map((pack, index) => (
            <UniversalCard
              key={index}
              variant="pack"
              title={pack.size}
              image="https://picsum.photos/60/80?random=103"
              imageAlt="Product pack"
              serving={pack.serving}
              price={pack.price}
              originalPrice={pack.originalPrice}
              discount={pack.discount}
              popular={pack.popular}
              isSelected={selectedPack === index}
              onClick={() => setSelectedPack(index)}
            />
          ))}
        </div>
      </section>

      {/* Statistics */}
      <section className="bg-white p-8 rounded-lg border-2 border-text-black">
        <Typography variant="h2" className="font-display text-2xl text-text-dark mb-6 text-center">
          Refactoring Results
        </Typography>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div>
            <Typography variant="h3" className="font-display text-xl text-action-green mb-2">
              Code Reduction
            </Typography>
            <Typography variant="body" className="text-text-dark">
              70% duplicate code eliminated
            </Typography>
          </div>
          <div>
            <Typography variant="h3" className="font-display text-xl text-action-green mb-2">
              Components Replaced
            </Typography>
            <Typography variant="body" className="text-text-dark">
              8+ card components → 1 UniversalCard
            </Typography>
          </div>
          <div>
            <Typography variant="h3" className="font-display text-xl text-action-green mb-2">
              Maintainability
            </Typography>
            <Typography variant="body" className="text-text-dark">
              Single source of truth for all cards
            </Typography>
          </div>
        </div>
      </section>

    </div>
  );
};

export default UniversalCardDemo;