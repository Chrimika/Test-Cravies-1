/**
 * CRAVIES - Header Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Main navigation header with mobile menu support
 */

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User } from 'lucide-react';
import { Typography, Button } from '../ui';
import { useMobileMenu } from '../../hooks';

export const Header: React.FC = () => {
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useMobileMenu();
  const location = useLocation();
  
  // Check if we're on the product page
  const isProductPage = location.pathname === '/product';

  return (
    <header className={`${isProductPage ? 'bg-orange-start' : 'bg-primary-yellow'} shadow-sm sticky top-0 z-50`}>
      <div className="w-full px-4 md:px-8 lg:px-12 xl:px-16">
        <div className="flex items-center py-3 md:py-4">
          {/* Left side - Logo and Nav */}
          <div className="flex items-center flex-1 md:flex-none">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="w-full md:w-auto">
                <Typography 
                  variant="h2" 
                  className={`font-display text-4xl md:text-4xl lg:text-5xl font-normal tracking-wide hover:opacity-80 transition-opacity text-center md:text-left ${isProductPage ? 'text-white' : 'text-orange-start'}`}
                >
                  CRAVIES
                </Typography>
              </Link>
            </div>

            {/* Desktop Navigation - Close to logo */}
            <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 ml-8 lg:ml-12">
              <Link 
                to="/" 
                className={`${isProductPage ? 'text-white hover:text-white' : 'text-text-dark hover:text-text-dark'} font-medium relative pb-1 after:content-[''] after:absolute after:bottom-0 after:left-0 ${location.pathname === '/' ? 'after:w-full' : 'after:w-0'} after:h-0.5 ${isProductPage ? 'after:bg-white' : 'after:bg-text-dark'} after:transition-all after:duration-300 after:origin-left hover:after:w-full`}
              >
                Shop
              </Link>
              <Link 
                to="/product" 
                className={`${isProductPage ? 'text-white hover:text-white' : 'text-text-dark hover:text-text-dark'} font-medium relative pb-1 after:content-[''] after:absolute after:bottom-0 after:left-0 ${location.pathname === '/product' ? 'after:w-full' : 'after:w-0'} after:h-0.5 ${isProductPage ? 'after:bg-white' : 'after:bg-text-dark'} after:transition-transform after:duration-300 after:origin-left hover:after:w-full`}
              >
                Build your bundle
              </Link>
              <a 
                href="#" 
                className={`${isProductPage ? 'text-white hover:text-white' : 'text-text-dark hover:text-text-dark'} font-medium relative pb-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 ${isProductPage ? 'after:bg-white' : 'after:bg-text-dark'} after:transition-all after:duration-300 after:origin-left hover:after:w-full`}
              >
                About us
              </a>
            </nav>
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-2 md:space-x-4 ml-auto">
            {/* Desktop Navigation Actions */}
            <div className="hidden md:flex items-center space-x-2 md:space-x-4">
              {/* Subscribe Save Button */}
              <Button 
                variant="primary" 
                size="small"
              >
                SUBSCRIBE NOW
              </Button>
              
              {/* Cart Icon */}
              <Button 
                variant="icon" 
                size="icon" 
                badge={1}
              >
                <ShoppingCart size={16} />
              </Button>
              
              {/* User Profile Icon */}
              <Button 
                variant="icon" 
                size="icon"
              >
                <User size={16} />
              </Button>
            </div>

            {/* Mobile Actions - Only Cart and Menu */}
            <div className="flex md:hidden items-center space-x-2">
              {/* Cart Icon - Mobile */}
              <Button 
                variant="icon" 
                size="icon" 
                badge={1}
              >
                <ShoppingCart size={16} />
              </Button>
              
              {/* Mobile Menu Button */}
              <Button
                variant="primary"
                size="small"
                onClick={toggleMobileMenu}
              >
                MENU
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-gray-100">
            <div className="flex flex-col space-y-3 pt-4">
              <Link 
                to="/" 
                className="text-text-dark hover:text-neutral-orange transition-colors font-medium py-2"
                onClick={closeMobileMenu}
              >
                Shop
              </Link>
              <Link 
                to="/product" 
                className="text-text-dark hover:text-neutral-orange transition-colors font-medium py-2"
                onClick={closeMobileMenu}
              >
                Build your bundle
              </Link>
              <a href="#" className="text-text-dark hover:text-neutral-orange transition-colors font-medium py-2">
                About us
              </a>
              <div className="pt-2">
                <Button 
                  variant="primary" 
                  size="small" 
                  className="w-full px-4 py-2 text-sm font-bold"
                >
                  SUBSCRIBE SAVE
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;