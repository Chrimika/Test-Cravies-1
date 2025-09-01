/**
 * Utility functions for formatting data
 * Phase 4 Refactoring - Centralized formatting logic
 */

// Price formatting
export const formatPrice = (price: number, currency: string = '€'): string => {
  return `${price.toFixed(2)}${currency}`;
};

export const formatPriceFromString = (priceString: string): string => {
  // Extract number from string like "34€" and format consistently
  const match = priceString.match(/[\d.]+/);
  if (match) {
    const price = parseFloat(match[0]);
    return formatPrice(price);
  }
  return priceString;
};

// Discount formatting
export const formatDiscount = (discount: number): string => {
  return `-${Math.abs(discount)}%`;
};

export const calculateDiscountedPrice = (originalPrice: number, discountPercent: number): number => {
  return originalPrice * (1 - Math.abs(discountPercent) / 100);
};

// Serving information formatting
export const formatServing = (pricePerServing: number, currency: string = '€'): string => {
  return `${pricePerServing.toFixed(2)}${currency}/serving`;
};

// Text formatting for display
export const formatProductName = (name: string): string => {
  return name.toUpperCase().replace(/\s+/g, '\n');
};

export const formatInstagramHandle = (handle: string): string => {
  return handle.startsWith('@') ? handle : `@${handle}`;
};

// Rating formatting
export const formatRating = (rating: number, showOutOf: boolean = true): string => {
  const formatted = rating.toFixed(1);
  return showOutOf ? `${formatted}/5` : formatted;
};

// Quantity formatting
export const formatQuantity = (quantity: number, unit: string = 'items'): string => {
  return `${quantity} ${quantity === 1 ? unit.slice(0, -1) : unit}`;
};

// URL slug formatting
export const formatUrlSlug = (text: string): string => {
  return text.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

// Pack size formatting
export const formatPackSize = (size: string): string => {
  return size.toUpperCase().replace('-', '-');
};