/**
 * Validation utility functions
 * Phase 4 Refactoring - Centralized validation logic
 */

// Product selection validation
export const validateFlavorSelection = (selectedFlavors: string[]): boolean => {
  return selectedFlavors.length > 0;
};

export const validatePackSelection = (selectedPackIndex: number, totalPacks: number): boolean => {
  return selectedPackIndex >= 0 && selectedPackIndex < totalPacks;
};

export const validateQuantity = (quantity: number, min: number = 1, max: number = 100): boolean => {
  return quantity >= min && quantity <= max && Number.isInteger(quantity);
};

// Form validation helpers
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhoneNumber = (phone: string): boolean => {
  const phoneRegex = /^\+?[\d\s-()]{10,}$/;
  return phoneRegex.test(phone);
};

// Content validation
export const validateRequired = (value: string | number | null | undefined): boolean => {
  if (typeof value === 'string') {
    return value.trim().length > 0;
  }
  return value !== null && value !== undefined;
};

export const validateMinLength = (value: string, minLength: number): boolean => {
  return value.trim().length >= minLength;
};

export const validateMaxLength = (value: string, maxLength: number): boolean => {
  return value.trim().length <= maxLength;
};

// Rating validation
export const validateRating = (rating: number, min: number = 1, max: number = 5): boolean => {
  return rating >= min && rating <= max && Number.isInteger(rating);
};

// Price validation
export const validatePrice = (price: string | number): boolean => {
  const numPrice = typeof price === 'string' ? parseFloat(price) : price;
  return !isNaN(numPrice) && numPrice > 0;
};

// Subscription validation
export const validateSubscriptionData = (data: {
  selectedFlavors: string[];
  selectedPackIndex: number;
  quantity: number;
  totalPacks: number;
}): {
  isValid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];
  
  if (!validateFlavorSelection(data.selectedFlavors)) {
    errors.push('Please select at least one flavor');
  }
  
  if (!validatePackSelection(data.selectedPackIndex, data.totalPacks)) {
    errors.push('Please select a valid pack size');
  }
  
  if (!validateQuantity(data.quantity)) {
    errors.push('Please select a valid quantity');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};