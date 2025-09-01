/**
 * CRAVIES - Product Pack Selection Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product pack selection component
 */

import React from 'react';
import Typography from '../ui/Typography';
import { UniversalCard } from '../common';

interface Pack {
  size: string;
  price: string;
  originalPrice: string;
  discount: string;
  serving: string;
  popular?: boolean;
}

interface ProductPackSelectionProps {
  packs: Pack[];
  selectedPackIndex?: number;
  onPackSelect?: (index: number) => void;
}

const ProductPackSelection: React.FC<ProductPackSelectionProps> = ({ 
  packs, 
  selectedPackIndex = 2,
  onPackSelect 
}) => {
  return (
    <div className="mb-6">
      <div className="flex items-center mb-4">
        <div className="w-6 h-6 bg-text-dark text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
          1
        </div>
        <Typography variant="h3" className="font-display text-lg font-bold text-text-dark">
          PICK YOUR PACK
        </Typography>
      </div>

      <div className="space-y-3">
        {packs.map((pack, index) => (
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
            isSelected={index === selectedPackIndex}
            onClick={() => onPackSelect?.(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductPackSelection;