/**
 * useScrollContainer Hook - Horizontal Scroll Logic
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Custom hook for horizontal scroll container logic
 * Eliminates duplicate scroll behavior in VideoContentSection, SocialProofSection, BenefitsSection
 */

import { useRef, useState, useEffect } from 'react';

interface UseScrollContainerOptions {
  enableDragScroll?: boolean;
  scrollStep?: number;
  autoScroll?: boolean;
  autoScrollInterval?: number;
}

interface UseScrollContainerReturn {
  scrollRef: React.RefObject<HTMLDivElement>;
  canScrollLeft: boolean;
  canScrollRight: boolean;
  scrollLeft: () => void;
  scrollRight: () => void;
  scrollToStart: () => void;
  scrollToEnd: () => void;
  isScrolling: boolean;
}

/**
 * Custom hook for horizontal scroll container logic
 * Eliminates duplicate scroll behavior in VideoContentSection, SocialProofSection, BenefitsSection
 * 
 * Features:
 * - Scroll navigation with left/right buttons
 * - Drag-to-scroll functionality (optional)
 * - Auto-scroll capability (optional)
 * - Scroll state tracking
 * - Touch/mobile-friendly scrolling
 */
export const useScrollContainer = (
  options: UseScrollContainerOptions = {}
): UseScrollContainerReturn => {
  const {
    enableDragScroll = false,
    scrollStep = 300,
    autoScroll = false,
    autoScrollInterval = 3000
  } = options;

  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollStartLeft, setScrollStartLeft] = useState(0);

  // Update scroll state
  const updateScrollState = () => {
    if (!scrollRef.current) return;

    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth);
  };

  // Scroll functions
  const scrollLeft = () => {
    if (!scrollRef.current) return;
    
    setIsScrolling(true);
    scrollRef.current.scrollBy({
      left: -scrollStep,
      behavior: 'smooth'
    });
    
    setTimeout(() => setIsScrolling(false), 300);
  };

  const scrollRight = () => {
    if (!scrollRef.current) return;
    
    setIsScrolling(true);
    scrollRef.current.scrollBy({
      left: scrollStep,
      behavior: 'smooth'
    });
    
    setTimeout(() => setIsScrolling(false), 300);
  };

  const scrollToStart = () => {
    if (!scrollRef.current) return;
    
    setIsScrolling(true);
    scrollRef.current.scrollTo({
      left: 0,
      behavior: 'smooth'
    });
    
    setTimeout(() => setIsScrolling(false), 300);
  };

  const scrollToEnd = () => {
    if (!scrollRef.current) return;
    
    setIsScrolling(true);
    scrollRef.current.scrollTo({
      left: scrollRef.current.scrollWidth,
      behavior: 'smooth'
    });
    
    setTimeout(() => setIsScrolling(false), 300);
  };

  // Drag scroll handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!enableDragScroll || !scrollRef.current) return;
    
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollStartLeft(scrollRef.current.scrollLeft);
    
    // Prevent text selection
    e.preventDefault();
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Scroll speed multiplier
    scrollRef.current.scrollLeft = scrollStartLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  // Auto-scroll effect
  useEffect(() => {
    if (!autoScroll || !scrollRef.current) return;

    const interval = setInterval(() => {
      if (!scrollRef.current) return;
      
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      
      if (scrollLeft >= scrollWidth - clientWidth) {
        scrollToStart();
      } else {
        scrollRight();
      }
    }, autoScrollInterval);

    return () => clearInterval(interval);
  }, [autoScroll, autoScrollInterval]);

  // Set up scroll listener
  useEffect(() => {
    const scrollElement = scrollRef.current;
    if (!scrollElement) return;

    scrollElement.addEventListener('scroll', updateScrollState);
    updateScrollState(); // Initial state

    return () => {
      scrollElement.removeEventListener('scroll', updateScrollState);
    };
  }, []);

  // Attach drag handlers if enabled
  const dragHandlers = enableDragScroll ? {
    onMouseDown: handleMouseDown,
    onMouseMove: handleMouseMove,
    onMouseUp: handleMouseUp,
    onMouseLeave: handleMouseLeave,
    style: { cursor: isDragging ? 'grabbing' : 'grab' }
  } : {};

  return {
    scrollRef,
    canScrollLeft,
    canScrollRight,
    scrollLeft,
    scrollRight,
    scrollToStart,
    scrollToEnd,
    isScrolling,
    ...dragHandlers
  };
};

export default useScrollContainer;