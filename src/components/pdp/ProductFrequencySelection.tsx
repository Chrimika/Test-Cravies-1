/**
 * CRAVIES - Product Frequency Selection Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product frequency selection component
 */

import React from 'react';
import Typography from '../ui/Typography';

type MembershipType = 'member' | 'non-member';

interface ProductFrequencySelectionProps {
  membershipType: MembershipType;
  onMembershipChange: (type: MembershipType) => void;
}

const ProductFrequencySelection: React.FC<ProductFrequencySelectionProps> = ({ 
  membershipType, 
  onMembershipChange 
}) => {
  return (
    <div className="mb-6">
      <div className="flex items-center mb-4">
        <div className="w-6 h-6 bg-text-dark text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
          3
        </div>
        <Typography variant="h3" className="font-display text-lg font-bold text-text-dark">
          PICK YOUR FREQUENCY
        </Typography>
      </div>

      <div className="space-y-3">
        {/* Cravies Member Option */}
        <div 
          className={`border-2 ${membershipType === 'member' ? 'border-text-black' : 'border-gray-300'} rounded-lg p-4 cursor-pointer hover:border-text-black transition-colors`}
          onClick={() => onMembershipChange('member')}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center">
              <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${membershipType === 'member' ? 'border-text-black bg-action-green' : 'border-gray-300 bg-white'}`}>
                {membershipType === 'member' && <div className="w-2 h-2 bg-white rounded-full"></div>}
              </div>
              <Typography variant="h3" className="font-display text-sm font-bold text-text-dark">
                CRAVIES MEMBER
              </Typography>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-gray-400 line-through text-sm">68,00€</span>
              <span className="text-action-green font-bold text-lg">49€</span>
              <span className="bg-action-green text-white px-2 py-1 rounded text-xs font-bold">
                -20%
              </span>
            </div>
          </div>

          {/* Dropdown for frequency */}
          <div className="mb-3 relative">
            <select className="w-full border-2 border-text-black rounded-md px-3 py-2 pr-28 text-sm font-medium bg-white appearance-none">
              <option value="14">Every 14 days</option>
              <option value="21">Every 21 days</option>
              <option value="30">Every 30 days</option>
            </select>
            {/* RECOMMENDED tag and arrow */}
            <div className="absolute inset-y-0 right-3 flex items-center gap-2 pointer-events-none">
              <div className="bg-orange-start text-white px-2 py-1 rounded-sm text-xs font-bold">
                RECOMMENDED
              </div>
              <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Benefits with checkmarks */}
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-text-dark rounded-sm mr-2 flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
              <Typography variant="small" className="text-text-dark text-sm">
                Cancel anytime
              </Typography>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-text-dark rounded-sm mr-2 flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
              <Typography variant="small" className="text-text-dark text-sm">
                Free delivery
              </Typography>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-text-dark rounded-sm mr-2 flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
              <Typography variant="small" className="text-text-dark text-sm">
                20% off all recurring orders
              </Typography>
            </div>
          </div>
        </div>

        {/* Non-Member Option */}
        <div 
          className={`border-2 ${membershipType === 'non-member' ? 'border-text-black' : 'border-gray-300'} rounded-lg p-4 cursor-pointer hover:border-text-black transition-colors`}
          onClick={() => onMembershipChange('non-member')}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${membershipType === 'non-member' ? 'border-text-black bg-action-green' : 'border-gray-300 bg-white'}`}>
                {membershipType === 'non-member' && <div className="w-2 h-2 bg-white rounded-full"></div>}
              </div>
              <Typography variant="h3" className="font-display text-sm font-bold text-text-dark">
                NON-MEMBER
              </Typography>
            </div>
            <span className="text-text-dark font-bold text-lg">33€</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductFrequencySelection;