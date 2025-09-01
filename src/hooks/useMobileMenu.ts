import { useState, useCallback } from 'react';

/**
 * Custom hook for managing mobile menu state
 * Provides consistent mobile menu functionality across components
 */
export const useMobileMenu = (initialOpen: boolean = false) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(initialOpen);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev);
  }, []);

  const openMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(true);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  return {
    isMobileMenuOpen,
    toggleMobileMenu,
    openMobileMenu,
    closeMobileMenu,
  };
};

export default useMobileMenu;