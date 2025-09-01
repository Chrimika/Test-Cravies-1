/**
 * CRAVIES - PDP Comparison Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product detail page comparison section
 */

import React, { useState } from 'react';
import Typography from '../ui/Typography';
import { Check, X } from 'lucide-react';

export const PDPComparisonSection: React.FC = () => {
  const [selectedColumn, setSelectedColumn] = useState(1); // 1 = CRAVIES (second column)

  const products = [
    { name: 'CRAVIES', image: 'https://picsum.photos/120/150?random=501' },
    { name: 'REGULAR CEREAL', image: 'https://picsum.photos/120/150?random=502' },
    { name: 'GRANOLA', image: 'https://picsum.photos/120/150?random=503' },
    { name: 'PROTEIN BAR', image: 'https://picsum.photos/120/150?random=504' }
  ];

  const comparisonData = [
    {
      label: 'PROTEIN',
      values: ['11-12G', '3-4G', '8-10G', '15-20G']
    },
    {
      label: 'SUGAR',
      values: ['0G', '12-15G', '6-8G', '8-12G']
    },
    {
      label: 'CALORIES',
      values: ['110', '150', '130', '200']
    },
    {
      label: 'NET CARBS',
      values: ['7-8G', '25-30G', '15-18G', '10-15G']
    },
    {
      label: 'VEGAN',
      values: [true, false, true, false]
    }
  ];

  return (
    <section className="py-8 md:py-12 bg-orange-start w-full">
      <div className="w-full px-2 md:px-4">
        {/* Main headline - white text, 95% width */}
        <div className="w-[95%] mx-auto mb-12">
          <Typography 
            variant="h1" 
            className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-white text-center"
          >
            WE'RE NOT THE SAME AS REGULAR CEREALS...
          </Typography>
        </div>

        {/* Comparison Table */}
        <div className="w-full overflow-x-auto px-4 md:px-60">
          <div className="grid grid-cols-5 relative min-w-[480px]">
            {/* White selector background - moves based on selected column */}
            <div 
              className="absolute inset-y-0 w-1/5 bg-white rounded-xl transition-all duration-300 ease-in-out"
              style={{ 
                left: `${selectedColumn * 20}%` 
              }}
            ></div>
            
            {/* Header Row with Images */}
            <div className="col-span-5 grid grid-cols-5 relative z-10 mb-4">
              {/* Empty first column */}
              <div></div>
              
              {/* Product columns */}
              {products.map((product, index) => (
                <div 
                  key={index}
                  className="flex flex-col items-center justify-end pb-4 cursor-pointer"
                  onClick={() => setSelectedColumn(index + 1)}
                >
                  {/* Product name - only show for selected column */}
                  {selectedColumn === index + 1 && (
                    <Typography variant="body" className="text-text-dark font-bold mb-2 text-xs md:text-sm">
                      {product.name}
                    </Typography>
                  )}
                  <div className="w-14 h-20 md:w-16 md:h-24">
                    <img
                      src={product.image}
                      alt={`${product.name} box`}
                      className="w-full h-full object-cover rounded"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Comparison Rows */}
            {comparisonData.map((row, index) => (
              <React.Fragment key={index}>
                <div className="col-span-5 grid grid-cols-5 relative z-10">
                  {/* Label column */}
                  <div className="py-4 md:py-5 flex items-center justify-center">
                    <Typography variant="body" className="text-white font-bold text-xs md:text-sm text-center">
                      {row.label}
                    </Typography>
                  </div>
                  
                  {/* Value columns for each product */}
                  {row.values.map((value, valueIndex) => (
                    <div 
                      key={valueIndex}
                      className="py-4 md:py-5 flex items-center justify-center cursor-pointer"
                      onClick={() => setSelectedColumn(valueIndex + 1)}
                    >
                      {typeof value === 'boolean' ? (
                        value ? (
                          <div className="w-5 h-5 md:w-6 md:h-6 bg-action-green rounded-full flex items-center justify-center">
                            <Check className="w-3 h-3 md:w-4 md:h-4 text-white" strokeWidth={3} />
                          </div>
                        ) : (
                          <div className="w-5 h-5 md:w-6 md:h-6 bg-red-600 rounded-md flex items-center justify-center">
                            <X className="w-3 h-3 md:w-4 md:h-4 text-white" strokeWidth={3} />
                          </div>
                        )
                      ) : (
                        <Typography 
                          variant="body" 
                          className={`font-semibold text-xs md:text-sm text-center ${
                            selectedColumn === valueIndex + 1 ? 'text-text-dark' : 'text-white'
                          }`}
                        >
                          {value}
                        </Typography>
                      )}
                    </div>
                  ))}
                </div>
                
                {/* White horizontal divider lines that change color over white selector */}
                {(index === 0 || index === 1 || index === 2 || index === 3) && (
                  <div className="col-span-5 relative z-20 my-1">
                    {/* Main divider line */}
                    <div className="h-px bg-white/70 mx-4 relative">
                      {/* Dark overlay where it intersects with white selector */}
                      <div 
                        className="absolute h-full bg-text-dark/80 transition-all duration-300 ease-in-out"
                        style={{
                          left: `calc(${selectedColumn * 20}% - 4px)`,
                          width: '20%'
                        }}
                      ></div>
                    </div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Footer Text */}
          <div className="mt-6 text-center px-4">
            <Typography variant="small" className="text-white/90 text-xs md:text-sm">
              Comparaison basée sur des produits courants (céréales et encas) disponibles en grandes surfaces. Données valides au 01/06/2025
            </Typography>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PDPComparisonSection;