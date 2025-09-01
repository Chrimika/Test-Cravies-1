/**
 * CRAVIES - Frequency Selection Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product frequency selection section
 */

import React from 'react';
import Typography from '../ui/Typography';
import Button from '../ui/Button';
import { ProductSelection } from '../../pages/ProductDetailPage';

interface FrequencySelectionSectionProps {
  selection: ProductSelection;
  onUpdateSelection: (updates: Partial<ProductSelection>) => void;
}

const FrequencySelectionSection: React.FC<FrequencySelectionSectionProps> = ({
  selection,
  onUpdateSelection
}) => {
  const memberFrequencyOptions = [
    'Every 14 days',
    'Every 21 days', 
    'Every 30 days',
    'Every 45 days'
  ];

  return (
    <section className="bg-white py-8 md:py-12">
      <div className="container-mobile">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-8 h-8 bg-text-dark rounded-full flex items-center justify-center">
            <Typography variant="small" className="text-white font-bold">
              3
            </Typography>
          </div>
          <Typography 
            variant="h2" 
            className="font-display text-2xl md:text-3xl font-bold text-text-dark"
          >
            PICK YOUR FREQUENCY
          </Typography>
        </div>

        {/* Member Option */}
        <div className="space-y-4">
          <div
            className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
              selection.frequency === 'member'
                ? 'border-action-green bg-action-green/5'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => onUpdateSelection({ frequency: 'member' })}
          >
            <div className="flex items-center justify-between mb-4">
              {/* Radio button and title */}
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selection.frequency === 'member'
                    ? 'border-action-green bg-action-green'
                    : 'border-gray-300'
                }`}>
                  {selection.frequency === 'member' && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
                <Typography variant="body" className="font-bold text-text-dark">
                  CRAVIES MEMBER
                </Typography>
              </div>

              {/* Pricing */}
              <div className="text-right">
                <div className="flex items-center gap-2">
                  <Typography variant="small" className="text-gray-400 line-through text-xs">
                    68,00€
                  </Typography>
                  <Typography variant="body" className="font-bold text-action-green text-lg">
                    49€
                  </Typography>
                  <div className="bg-action-green text-white px-2 py-1 rounded text-xs font-bold">
                    -30%
                  </div>
                </div>
              </div>
            </div>

            {/* Member frequency dropdown */}
            {selection.frequency === 'member' && (
              <div className="border-t pt-4">
                <select
                  value={selection.memberFrequency}
                  onChange={(e) => onUpdateSelection({ memberFrequency: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-action-green"
                >
                  {memberFrequencyOptions.map((freq) => (
                    <option key={freq} value={freq}>
                      {freq}
                    </option>
                  ))}
                </select>
                <div className="flex items-center justify-center gap-6 mt-4 text-xs text-gray-600">
                  <span className="flex items-center gap-1">
                    ✕ Cancel anytime
                  </span>
                  <span className="flex items-center gap-1">
                    🚚 Free delivery
                  </span>
                  <span className="flex items-center gap-1">
                    💰 30% off all recurring orders
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Non-Member Option */}
          <div
            className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
              selection.frequency === 'non-member'
                ? 'border-action-green bg-action-green/5'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => onUpdateSelection({ frequency: 'non-member' })}
          >
            <div className="flex items-center justify-between">
              {/* Radio button and title */}
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selection.frequency === 'non-member'
                    ? 'border-action-green bg-action-green'
                    : 'border-gray-300'
                }`}>
                  {selection.frequency === 'non-member' && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
                <Typography variant="body" className="font-bold text-text-dark">
                  NON-MEMBER
                </Typography>
              </div>

              {/* Pricing */}
              <div className="text-right">
                <Typography variant="body" className="font-bold text-text-dark text-lg">
                  33€
                </Typography>
              </div>
            </div>
          </div>
        </div>

        {/* Add to Cart Button */}
        {selection.packSize && selection.flavors.length > 0 && selection.frequency && (
          <div className="mt-8">
            <Button 
              variant="primary" 
              size="large" 
              className="w-full text-lg"
            >
              <div className="flex items-center justify-between w-full">
                <span>ADD TO CART</span>
                <span>
                  {selection.frequency === 'member' ? '$29,00' : '$33,00'}
                </span>
              </div>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default FrequencySelectionSection;