/**
 * CRAVIES - Footer Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Site footer with links and social media
 */

import React from 'react';
import Typography from '../ui/Typography';
import Button from '../ui/Button';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white py-8 md:py-12">
      {/* Footer card with black border and yellow background - full width */}
      <div className="bg-primary-yellow border-2 border-text-black mx-4 md:mx-8 rounded-lg p-6 md:p-10">
          {/* Giant CRAVIES Logo - full width */}
          <div className="mb-6 md:mb-8">
            <Typography 
              variant="h1" 
              className="font-display text-6xl md:text-8xl lg:text-9xl font-bold tracking-wider text-orange-start w-full"
            >
              CRAVIES
            </Typography>
          </div>
          
          {/* Social Media Button - left aligned */}
          <div className="mb-8 md:mb-10">
            <Button 
              variant="secondary" 
              size="medium"
              className="px-6 py-3 text-sm font-bold bg-action-green text-white hover:bg-green-600 border-2 border-text-black"
            >
              FOLLOW US ON INSTAGRAM
            </Button>
          </div>

          {/* Main footer content grid */}
          {/* Desktop: 4 columns with larger first and last, Mobile: custom layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-8">
            {/* Mobile: 2x2 grid layout - Newsletter first, About second, Shop and Help on same row */}
            <div className="grid grid-cols-1 md:hidden gap-6">
              <div>
                <Typography variant="h3" className="font-display text-base font-bold text-orange-start mb-4">
                  OUR EMAILS ARE ALL CEREAL, WITH A BIT OF EMOTIONAL SUPPORT
                </Typography>
                <div className="bg-white border-2 border-text-black rounded-lg p-1 flex items-center">
                  <input
                    type="email"
                    placeholder="Email address"
                    className="flex-1 px-3 py-2 text-sm focus:outline-none bg-transparent"
                  />
                  <button className="bg-text-black text-white px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors font-[900]" style={{ fontWeight: 900 }}>
                    →
                  </button>
                </div>
              </div>
              
              <div>
                <Typography variant="h3" className="font-display text-base font-bold text-text-dark mb-4">
                  ABOUT US
                </Typography>
                <Typography variant="small" className="text-text-dark leading-relaxed text-sm">
                  We used to eat cereal.<br />
                  Then we became adults. Big mistake.<br />
                  So we fixed cereal. Now everything's fine.<br />
                  Probably.
                </Typography>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Typography variant="h3" className="font-display text-base font-bold text-text-dark mb-4">
                    SHOP
                  </Typography>
                  <div className="space-y-1">
                    <Typography variant="small" className="text-text-dark hover:text-orange-start transition-colors cursor-pointer block text-sm">
                      Choco Boom
                    </Typography>
                    <Typography variant="small" className="text-text-dark hover:text-orange-start transition-colors cursor-pointer block text-sm">
                      Peanut Crazy
                    </Typography>
                    <Typography variant="small" className="text-text-dark hover:text-orange-start transition-colors cursor-pointer block text-sm">
                      Honey Crunch
                    </Typography>
                    <Typography variant="small" className="text-text-dark hover:text-orange-start transition-colors cursor-pointer block text-sm">
                      Cookie N'Cream
                    </Typography>
                  </div>
                </div>
                
                <div>
                  <Typography variant="h3" className="font-display text-base font-bold text-text-dark mb-4">
                    HELP
                  </Typography>
                  <div className="space-y-1">
                    <Typography variant="small" className="text-text-dark hover:text-orange-start transition-colors cursor-pointer block text-sm">
                      About us
                    </Typography>
                    <Typography variant="small" className="text-text-dark hover:text-orange-start transition-colors cursor-pointer block text-sm">
                      My subscription
                    </Typography>
                    <Typography variant="small" className="text-text-dark hover:text-orange-start transition-colors cursor-pointer block text-sm">
                      FAQ
                    </Typography>
                    <Typography variant="small" className="text-text-dark hover:text-orange-start transition-colors cursor-pointer block text-sm">
                      Contact
                    </Typography>
                  </div>
                </div>
              </div>
            </div>
            {/* Desktop only grid */}
            <div className="hidden md:grid md:col-span-12 md:grid-cols-12 gap-8">
              {/* About Us - Desktop: first (4 columns) */}
              <div className="md:col-span-4">
                <Typography variant="h3" className="font-display text-lg font-bold text-text-dark mb-4">
                  ABOUT US
                </Typography>
                <Typography variant="small" className="text-text-dark leading-relaxed text-sm">
                  We used to eat cereal.<br />
                  Then we became adults. Big mistake.<br />
                  So we fixed cereal. Now everything's fine.<br />
                  Probably.
                </Typography>
              </div>
              
              {/* Shop - Desktop: (2 columns) */}
              <div className="md:col-span-2">
                <Typography variant="h3" className="font-display text-lg font-bold text-text-dark mb-4">
                  SHOP
                </Typography>
                <div className="space-y-1">
                  <Typography variant="small" className="text-text-dark hover:text-orange-start transition-colors cursor-pointer block text-sm">
                    Choco Boom
                  </Typography>
                  <Typography variant="small" className="text-text-dark hover:text-orange-start transition-colors cursor-pointer block text-sm">
                    Peanut Crazy
                  </Typography>
                  <Typography variant="small" className="text-text-dark hover:text-orange-start transition-colors cursor-pointer block text-sm">
                    Honey Crunch
                  </Typography>
                  <Typography variant="small" className="text-text-dark hover:text-orange-start transition-colors cursor-pointer block text-sm">
                    Cookie N'Cream
                  </Typography>
                </div>
              </div>
              
              {/* Help - Desktop: (2 columns) */}
              <div className="md:col-span-2">
                <Typography variant="h3" className="font-display text-lg font-bold text-text-dark mb-4">
                  HELP
                </Typography>
                <div className="space-y-1">
                  <Typography variant="small" className="text-text-dark hover:text-orange-start transition-colors cursor-pointer block text-sm">
                    About us
                  </Typography>
                  <Typography variant="small" className="text-text-dark hover:text-orange-start transition-colors cursor-pointer block text-sm">
                    My subscription
                  </Typography>
                  <Typography variant="small" className="text-text-dark hover:text-orange-start transition-colors cursor-pointer block text-sm">
                    FAQ
                  </Typography>
                  <Typography variant="small" className="text-text-dark hover:text-orange-start transition-colors cursor-pointer block text-sm">
                    Contact
                  </Typography>
                </div>
              </div>
              
              {/* Newsletter signup - Desktop: last (4 columns) */}
              <div className="md:col-span-4">
                <Typography variant="h3" className="font-display text-lg font-bold text-orange-start mb-4">
                  OUR EMAILS ARE ALL CEREAL, WITH A BIT OF EMOTIONAL SUPPORT
                </Typography>
                <div className="bg-white border-2 border-text-black rounded-lg p-1 flex items-center">
                  <input
                    type="email"
                    placeholder="Email address"
                    className="flex-1 px-3 py-2 text-sm focus:outline-none bg-transparent"
                  />
                  <button className="bg-text-black text-white px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors font-[900]" style={{ fontWeight: 900 }}>
                    →
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom section - left aligned */}
          <div className="border-t border-text-dark/20 pt-4">
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <Typography variant="small" className="text-text-dark text-xs">
                Terms
              </Typography>
              <Typography variant="small" className="text-text-dark text-xs">
                |
              </Typography>
              <Typography variant="small" className="text-text-dark text-xs">
                Refund Policy
              </Typography>
              <Typography variant="small" className="text-text-dark text-xs">
                |
              </Typography>
              <Typography variant="small" className="text-text-dark text-xs">
                Legal Info
              </Typography>
            </div>
          </div>
        </div>
    </footer>
  );
};

export default Footer;