/**
 * CRAVIES - Product Hero Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product detail page hero section
 */

import React from 'react';
import ProductCarousel from './ProductCarousel';
import ProductDetailsCard from './ProductDetailsCard';

const ProductHeroSection: React.FC = () => {
  const products = [
    {
      name: 'PEANUT LOVER',
      image: 'https://picsum.photos/400/600?random=100'
    },
    {
      name: 'CHOCO BOOM',
      image: 'https://picsum.photos/400/600?random=101'
    },
    {
      name: 'HONEY CRUNCH',
      image: 'https://picsum.photos/400/600?random=102'
    }
  ];

  return (
    <section className="bg-orange-start py-8 md:py-12">
      <div className="mx-4 md:mx-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start lg:px-70 xl:px-70">
          {/* Left Column - Carousel */}
          <div className="order-1 lg:order-1">
            <ProductCarousel products={products} />
          </div>

          {/* Right Column - Details Card */}
          <div className="order-2 lg:order-2">
            <ProductDetailsCard />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductHeroSection;