/**
 * CRAVIES - Product Detail Page Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product detail page with customization options for CRAVIES cereal subscription
 */

import React, { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { SectionDivider } from '../components/ui';
import ProductHeroSection from '../components/pdp/ProductHeroSection';
import PDPSubscriptionSection from '../components/pdp/PDPSubscriptionSection';
import PDPBenefitsSection from '../components/pdp/PDPBenefitsSection';
import VideoContentSection from '../components/sections/VideoContentSection';
import PDPTextAccordionSection from '../components/pdp/PDPTextAccordionSection';
import PDPReviewsSection from '../components/pdp/PDPReviewsSection';
import PDPNeverSection from '../components/pdp/PDPNeverSection';
import PDPComparisonSection from '../components/pdp/PDPComparisonSection';
import PackSelectionSection from '../components/pdp/PackSelectionSection';
import FlavorSelectionSection from '../components/pdp/FlavorSelectionSection';
import FrequencySelectionSection from '../components/pdp/FrequencySelectionSection';
import ProductInfoSection from '../components/pdp/ProductInfoSection';

export interface ProductSelection {
  packSize: '4-box' | '6-box' | '8-box' | null;
  flavors: string[];
  frequency: 'member' | 'non-member' | null;
  memberFrequency: string;
}

const ProductDetailPage: React.FC = () => {
  const [selection, setSelection] = useState<ProductSelection>({
    packSize: null,
    flavors: [],
    frequency: null,
    memberFrequency: 'Every 14 days'
  });

  const updateSelection = (updates: Partial<ProductSelection>) => {
    setSelection(prev => ({ ...prev, ...updates }));
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Product Detail Page Content */}
      <main>
        <ProductHeroSection />
        <SectionDivider />
        <PDPSubscriptionSection />
        <SectionDivider />
        <PDPBenefitsSection />
        <SectionDivider />
        <PDPNeverSection />
        <SectionDivider />
        <PDPComparisonSection />
        <SectionDivider />
        <VideoContentSection />
        <SectionDivider />
        <PDPTextAccordionSection />
        <SectionDivider />
        <PDPReviewsSection />
        {/* <PackSelectionSection 
          selectedPack={selection.packSize}
          onPackSelect={(packSize) => updateSelection({ packSize })}
        />
        <FlavorSelectionSection 
          selectedFlavors={selection.flavors}
          onFlavorToggle={(flavor) => {
            const newFlavors = selection.flavors.includes(flavor)
              ? selection.flavors.filter(f => f !== flavor)
              : [...selection.flavors, flavor];
            updateSelection({ flavors: newFlavors });
          }}
        />
        <FrequencySelectionSection 
          selection={selection}
          onUpdateSelection={updateSelection}
        />
        <ProductInfoSection /> */}
      </main>
      
      <Footer />
    </div>
  );
};

export default ProductDetailPage;