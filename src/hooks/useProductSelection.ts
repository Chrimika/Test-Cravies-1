import { useState, useCallback } from 'react';

/**
 * Custom hook for managing product selection state
 * Handles flavor selection, pack selection, and quantity management
 */

interface FlavorOption {
  id: string;
  name: string;
  color: string;
  textColor?: string;
  selected?: boolean;
}

interface PackOption {
  size: string;
  price: string;
  originalPrice: string;
  discount: string;
  serving: string;
  popular?: boolean;
}

export const useProductSelection = () => {
  const [selectedFlavor, setSelectedFlavor] = useState<string>('');
  const [selectedFlavors, setSelectedFlavors] = useState<string[]>([]);
  const [selectedPackIndex, setSelectedPackIndex] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);

  // Single flavor selection (for homepage flavor selection)
  const handleFlavorSelect = useCallback((flavorId: string) => {
    setSelectedFlavor(prev => prev === flavorId ? '' : flavorId);
  }, []);

  // Multiple flavor selection (for PDP flavor selection)
  const handleFlavorToggle = useCallback((flavorId: string) => {
    setSelectedFlavors(prev => {
      const isSelected = prev.includes(flavorId);
      if (isSelected) {
        return prev.filter(id => id !== flavorId);
      } else {
        return [...prev, flavorId];
      }
    });
  }, []);

  // Pack selection
  const handlePackSelect = useCallback((index: number) => {
    setSelectedPackIndex(index);
  }, []);

  // Quantity management
  const incrementQuantity = useCallback(() => {
    setQuantity(prev => prev + 1);
  }, []);

  const decrementQuantity = useCallback(() => {
    setQuantity(prev => Math.max(1, prev - 1));
  }, []);

  const setQuantityValue = useCallback((value: number) => {
    setQuantity(Math.max(1, value));
  }, []);

  // Reset all selections
  const resetSelections = useCallback(() => {
    setSelectedFlavor('');
    setSelectedFlavors([]);
    setSelectedPackIndex(0);
    setQuantity(1);
  }, []);

  // Validation helpers
  const hasFlavorSelection = selectedFlavor !== '' || selectedFlavors.length > 0;
  const isValidSelection = hasFlavorSelection && selectedPackIndex >= 0;

  return {
    // Single flavor state
    selectedFlavor,
    handleFlavorSelect,
    
    // Multiple flavors state
    selectedFlavors,
    handleFlavorToggle,
    
    // Pack selection state
    selectedPackIndex,
    handlePackSelect,
    
    // Quantity state
    quantity,
    incrementQuantity,
    decrementQuantity,
    setQuantityValue,
    
    // Utilities
    resetSelections,
    hasFlavorSelection,
    isValidSelection,
  };
};

export default useProductSelection;