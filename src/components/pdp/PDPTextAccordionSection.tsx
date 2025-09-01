/**
 * CRAVIES - PDP Text Accordion Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product detail page accordion section
 */

import React, { useState } from 'react';
import Typography from '../ui/Typography';

export const PDPTextAccordionSection: React.FC = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: 'WHAT IS CRAVIES ?',
      answer: 'CRAVIES is a revolutionary cereal subscription service that recreates your favorite childhood cereal flavors with grown-up nutrition. We use natural ingredients, zero added sugar, and pack each serving with 11-12g of protein while maintaining that nostalgic taste you crave.'
    },
    {
      question: 'IS IT REALLY HEALTHY?',
      answer: 'Absolutely! Our cereals contain 90% less sugar than traditional brands, 3x more protein, and are made with whole grain oats, natural sweeteners like monk fruit and stevia, and real ingredients. No artificial colors, flavors, or preservatives.'
    },
    {
      question: 'DOES IT CONTAIN GLUTEN?',
      answer: 'Most of our flavors are naturally gluten-free, made with certified gluten-free oats. However, we always recommend checking the individual product labels if you have severe gluten sensitivities, as our facility processes various grains.'
    },
    {
      question: 'WHY CHOOSE CRAVIES OVER TRADITIONAL CEREALS?',
      answer: 'Traditional cereals are loaded with sugar (up to 12g per serving!) and artificial ingredients. CRAVIES gives you the same great taste with 0g added sugar, high protein content, natural ingredients, and the convenience of home delivery. Plus, you\'ll avoid the afternoon sugar crash!'
    },
    {
      question: 'SHIPPING',
      answer: 'We offer free shipping on all subscription orders within the continental US. One-time purchases have a flat shipping rate of $4.99. All orders are processed within 1-2 business days and typically arrive within 3-5 business days via eco-friendly packaging.'
    }
  ];

  return (
    <section className="py-12 md:py-20 bg-pink-400">
      <div className="mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start max-w-7xl mx-auto">
          
          {/* Left Column - Text Content */}
          <div className="space-y-6 text-center md:text-left">
            {/* Normal text */}
            <Typography variant="body" className="text-lg text-orange-start">
              Frequently Asked Questions
            </Typography>
            
            {/* Big headline with line break */}
            <Typography 
              variant="h1" 
              className="text-3xl md:text-4xl lg:text-5xl font-[900] text-orange-start leading-tight"
            >
              QUESTIONS ?<br/>WE ANSWER
            </Typography>
            
            {/* Yellow help card - black border squircle, full width */}
            <div className="w-full bg-primary-yellow border-2 border-text-black rounded-xl p-6">
              <Typography variant="h3" className="font-display text-xl font-bold text-text-dark mb-3">
                NEED HELPS?
              </Typography>
              <Typography variant="body" className="text-text-dark leading-relaxed">
                Our customer support team is here to help you with any questions about CRAVIES, shipping, subscriptions, or anything else. Get in touch and we'll get back to you within 24 hours.
              </Typography>
            </div>
          </div>

          {/* Right Column - FAQ Accordions Card */}
          <div className="bg-white border-2 border-text-black rounded-xl p-6">
            <div className="space-y-2">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-gray-200">
                  <button 
                    className="w-full text-left py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  >
                    <Typography variant="body" className="text-text-dark font-semibold text-sm pr-4">
                      {faq.question}
                    </Typography>
                    <span className="text-text-dark font-bold text-xl flex-shrink-0">
                      {openFAQ === index ? '−' : '+'}
                    </span>
                  </button>
                  {openFAQ === index && (
                    <div className="pb-4 px-1">
                      <Typography variant="body" className="text-gray-700 text-sm leading-relaxed">
                        {faq.answer}
                      </Typography>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PDPTextAccordionSection;