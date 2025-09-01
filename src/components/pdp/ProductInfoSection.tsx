/**
 * CRAVIES - Product Info Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product information section
 */

import React, { useState } from 'react';
import Typography from '../ui/Typography';
import Button from '../ui/Button';

const ProductInfoSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ingredients' | 'nutrition' | 'faq'>('ingredients');

  const ingredientsData = [
    {
      flavor: 'CHOCO BOOM',
      ingredients: 'Whole grain oats, cocoa powder, dark chocolate chips, natural vanilla extract, monk fruit sweetener, sea salt'
    },
    {
      flavor: 'COOKIES & CREAM',
      ingredients: 'Whole grain oats, coconut flour, vanilla protein powder, crushed vanilla cookies, natural cream flavor, stevia'
    },
    {
      flavor: 'PEANUT CRAZY', 
      ingredients: 'Whole grain oats, natural peanut butter, roasted peanuts, honey, cinnamon, sea salt'
    },
    {
      flavor: 'HONEY CRUNCH',
      ingredients: 'Whole grain oats, honey, almonds, quinoa crisps, cinnamon, natural vanilla'
    }
  ];

  const nutritionFacts = [
    { nutrient: 'Calories', value: '120 per serving' },
    { nutrient: 'Protein', value: '11-12g' },
    { nutrient: 'Net Carbs', value: '8-11g' },
    { nutrient: 'Sugar', value: '0g' },
    { nutrient: 'Fiber', value: '4-6g' },
    { nutrient: 'Fat', value: '3-5g' }
  ];

  const faqData = [
    {
      question: 'How is CRAVIES different from regular cereal?',
      answer: 'CRAVIES contains 90% less sugar, 3x more protein, and uses only natural ingredients. We recreated childhood flavors with grown-up nutrition.'
    },
    {
      question: 'Is it really 0g sugar?',
      answer: 'Yes! We use natural sweeteners like monk fruit and stevia instead of added sugars, giving you that sweet taste without the sugar crash.'
    },
    {
      question: 'What about shipping?',
      answer: 'Free shipping on all subscription orders. One-time purchases have a flat shipping rate. All orders ship within 2-3 business days.'
    },
    {
      question: 'Can I cancel my subscription anytime?',
      answer: 'Absolutely! Cancel, pause, or modify your subscription anytime from your account dashboard. No commitments, no hassle.'
    }
  ];

  const tabs = [
    { id: 'ingredients' as const, label: 'INGREDIENTS' },
    { id: 'nutrition' as const, label: 'NUTRITION' },
    { id: 'faq' as const, label: 'FAQ' }
  ];

  return (
    <section className="bg-gray-50 py-8 md:py-12">
      <div className="container-mobile">
        {/* Section Header */}
        <div className="mb-8">
          <Typography 
            variant="h2" 
            className="font-display text-2xl md:text-3xl font-bold text-text-dark text-center"
          >
            PRODUCT INFORMATION
          </Typography>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-white rounded-lg p-1 shadow-sm">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-md font-bold text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'bg-action-green text-white'
                    : 'text-text-dark hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          {activeTab === 'ingredients' && (
            <div className="space-y-6">
              {ingredientsData.map((item, index) => (
                <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0">
                  <Typography variant="body" className="font-bold text-text-dark mb-2">
                    {item.flavor}
                  </Typography>
                  <Typography variant="body" className="text-gray-700 text-sm leading-relaxed">
                    {item.ingredients}
                  </Typography>
                </div>
              ))}
              <div className="mt-6 p-4 bg-action-green/10 rounded-lg">
                <Typography variant="small" className="text-action-green font-bold text-xs">
                  ✓ All Natural • ✓ No Artificial Colors • ✓ Gluten-Free Options Available
                </Typography>
              </div>
            </div>
          )}

          {activeTab === 'nutrition' && (
            <div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {nutritionFacts.map((fact, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <Typography variant="body" className="text-text-dark font-medium text-sm">
                      {fact.nutrient}
                    </Typography>
                    <Typography variant="body" className="font-bold text-text-dark text-sm">
                      {fact.value}
                    </Typography>
                  </div>
                ))}
              </div>
              <div className="p-4 bg-primary-yellow/20 rounded-lg">
                <Typography variant="small" className="text-text-dark font-bold text-xs">
                  💪 High Protein • 🌱 Plant-Based • 🚫 No Added Sugar
                </Typography>
              </div>
            </div>
          )}

          {activeTab === 'faq' && (
            <div className="space-y-4">
              {faqData.map((faq, index) => (
                <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0">
                  <Typography variant="body" className="font-bold text-text-dark mb-2 text-sm">
                    {faq.question}
                  </Typography>
                  <Typography variant="body" className="text-gray-700 text-sm leading-relaxed">
                    {faq.answer}
                  </Typography>
                </div>
              ))}
              <div className="mt-6 text-center">
                <Typography variant="body" className="text-gray-600 text-sm">
                  Still have questions? 
                  <button className="text-action-green font-bold ml-1 hover:underline">
                    Contact us
                  </button>
                </Typography>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductInfoSection;