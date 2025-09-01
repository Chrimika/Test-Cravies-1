/**
 * CRAVIES - Product Details Card Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product details card component
 */

import React, { useState } from 'react';
import Typography from '../ui/Typography';
import CartButton from '../ui/CartButton';
import ProductPackSelection from './ProductPackSelection';
import ProductFlavorSelection from './ProductFlavorSelection';
import ProductFrequencySelection from './ProductFrequencySelection';
import ProductGuarantees from './ProductGuarantees';
import ProductFAQ from './ProductFAQ';

type MembershipType = 'member' | 'non-member';

const ProductDetailsCard: React.FC = () => {
  const [membershipType, setMembershipType] = useState<MembershipType>('member');

  const packs = [
    { size: '4-BOX PACK', price: '34€', originalPrice: '68,00€', discount: '-10%', serving: '$1.19/serving' },
    { size: '6-BOX PACK', price: '34€', originalPrice: '68,00€', discount: '-14%', serving: '$1.19/serving' },
    { size: '8-BOX PACK', price: '34€', originalPrice: '68,00€', discount: '-20%', serving: '$1.19/serving', popular: true }
  ];

  return (
    <div className="bg-white border-2 border-text-black rounded-lg p-6">
      {/* Rating */}
      <div className="flex items-center mb-4">
        <div className="flex mr-2">
          {[1,2,3,4,5].map((star) => (
            <span key={star} className="text-primary-yellow text-sm">★</span>
          ))}
        </div>
        <Typography variant="small" className="text-text-dark font-semibold text-xs">
          RATED 4.9/5 BY 1,250+ HAPPY CUSTOMERS
        </Typography>
      </div>

      {/* Product Title */}
      <Typography 
        variant="h1" 
        className="font-display text-2xl md:text-4xl font-bold text-text-dark mb-4"
      >
        VARIETY PACK
      </Typography>

      {/* Description */}
      <Typography variant="body" className="text-text-dark mb-6">
        We take the cereals you loved as a kid and give them a healthy reboot – same great taste, none of the junk.
      </Typography>

      {/* Step 1: Pick Your Pack */}
      <ProductPackSelection packs={packs} />

      {/* Step 2: Pick Your Flavours */}
      <ProductFlavorSelection />

      {/* Step 3: Pick Your Frequency */}
      <ProductFrequencySelection 
        membershipType={membershipType}
        onMembershipChange={setMembershipType}
      />

      {/* Add to Cart Button */}
      <div className="mb-6">
        <CartButton 
          text="ADD TO CART"
          price="$29.00"
          variant="primary" 
          size="large"
        />
      </div>

      {/* Guarantee Badges */}
      <ProductGuarantees />

      {/* FAQ Section */}
      <ProductFAQ />
    </div>
  );
};

export default ProductDetailsCard;