/**
 * CRAVIES - PDP Never Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product detail page never section
 */

import React from 'react';
import Typography from '../ui/Typography';

interface ExclusionItem {
  color: string;
  imageUrl: string;
  title: string;
  subtitle: string;
}

export const PDPNeverSection: React.FC = () => {
  const exclusions: ExclusionItem[] = [
    {
      color: 'bg-orange-end', // Orange
      imageUrl: 'https://picsum.photos/150/150?random=401',
      title: 'PALM OIL?',
      subtitle: 'NOPE.'
    },
    {
      color: 'bg-action-green', // Green
      imageUrl: 'https://picsum.photos/150/150?random=402',
      title: 'ARTIFICIAL COLORS?',
      subtitle: "NEVER HEARD OF 'EM."
    },
    {
      color: 'bg-primary-yellow', // Yellow
      imageUrl: 'https://picsum.photos/150/150?random=403',
      title: 'ADDED SUGAR?',
      subtitle: 'NOT IN OUR CEREAL.'
    },
    {
      color: 'bg-playful-pink', // Pink
      imageUrl: 'https://picsum.photos/150/150?random=404',
      title: 'SKETCHY SWEETENERS?',
      subtitle: 'BIG NO.'
    },
    {
      color: 'bg-neutral-500', // Brown
      imageUrl: 'https://picsum.photos/150/150?random=405',
      title: 'GMOS?',
      subtitle: 'NOT INVITED.'
    }
  ];

  return (
    <section className="py-12 md:py-20 bg-white w-full">
      <div className="w-full px-4">
        {/* Main headline - takes 95% of screen width */}
        <div className="w-[95%] mx-auto mb-12">
          <Typography 
            variant="h1" 
            className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-text-dark text-center"
          >
            CRAVIES NEVER MAKES THE BOWL WITHOUT...
          </Typography>
        </div>

        {/* Row of circles - Mobile with centered last item, Desktop grid */}
        <div className="md:hidden">
          {/* Mobile: First 4 items in 2x2 grid, last item centered */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            {exclusions.slice(0, 4).map((item, index) => (
              <div key={index} className="flex flex-col items-center">
                {/* Large circle with black border */}
                <div className={`relative w-32 h-32 ${item.color} border-4 border-text-black rounded-full p-4 mb-4`}>
                  {/* Inner circle with image */}
                  <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    {/* Cross-out line overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-full h-full" viewBox="0 0 100 100">
                        <line 
                          x1="20" y1="20" 
                          x2="80" y2="80" 
                          stroke="black" 
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                        <circle 
                          cx="50" cy="50" 
                          r="35" 
                          fill="none" 
                          stroke="black" 
                          strokeWidth="4"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
                
                {/* Title and subtitle */}
                <div className="text-center">
                  <Typography variant="body" className="font-bold text-text-dark text-sm mb-1">
                    {item.title}
                  </Typography>
                  <Typography variant="small" className="text-text-dark text-xs">
                    {item.subtitle}
                  </Typography>
                </div>
              </div>
            ))}
          </div>
          
          {/* Mobile: Last item centered */}
          <div className="flex justify-center">
            <div className="flex flex-col items-center">
              {/* Large circle with black border */}
              <div className={`relative w-32 h-32 ${exclusions[4].color} border-4 border-text-black rounded-full p-4 mb-4`}>
                {/* Inner circle with image */}
                <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center">
                  <img
                    src={exclusions[4].imageUrl}
                    alt={exclusions[4].title}
                    className="w-full h-full object-cover"
                  />
                  {/* Cross-out line overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      <line 
                        x1="20" y1="20" 
                        x2="80" y2="80" 
                        stroke="black" 
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <circle 
                        cx="50" cy="50" 
                        r="35" 
                        fill="none" 
                        stroke="black" 
                        strokeWidth="4"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              
              {/* Title and subtitle */}
              <div className="text-center">
                <Typography variant="body" className="font-bold text-text-dark text-sm mb-1">
                  {exclusions[4].title}
                </Typography>
                <Typography variant="small" className="text-text-dark text-xs">
                  {exclusions[4].subtitle}
                </Typography>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop: Original 5-column grid */}
        <div className="hidden md:grid md:grid-cols-5 gap-8 md:px-60">
          {exclusions.map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              {/* Large circle with black border */}
              <div className={`relative w-40 h-40 ${item.color} border-4 border-text-black rounded-full p-4 mb-4`}>
                {/* Inner circle with image */}
                <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Cross-out line overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      <line 
                        x1="20" y1="20" 
                        x2="80" y2="80" 
                        stroke="black" 
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <circle 
                        cx="50" cy="50" 
                        r="35" 
                        fill="none" 
                        stroke="black" 
                        strokeWidth="4"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              
              {/* Title and subtitle */}
              <div className="text-center">
                <Typography variant="body" className="font-bold text-text-dark text-sm mb-1">
                  {item.title}
                </Typography>
                <Typography variant="small" className="text-text-dark text-xs">
                  {item.subtitle}
                </Typography>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PDPNeverSection;