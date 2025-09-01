/**
 * Product constants and configurations
 * Phase 4 Refactoring - Centralized product data
 */

export interface FlavorOption {
  id: string;
  name: string;
  displayName: string;
  color: string;
  textColor: string;
  bestSeller?: boolean;
  description?: string;
}

export interface PackOption {
  id: string;
  size: string;
  boxes: number;
  price: number;
  originalPrice: number;
  discountPercent: number;
  pricePerServing: number;
  popular?: boolean;
  savings?: string;
}

export const FLAVORS: FlavorOption[] = [
  {
    id: 'honey-crunch',
    name: 'HONEY\nCRUNCH',
    displayName: 'HONEY CRUNCH',
    color: 'bg-neutral-orange',
    textColor: 'text-white',
    description: 'Sweet honey-glazed crunch with natural ingredients',
  },
  {
    id: 'cookies-cream',
    name: 'COOKIES\nN\'CREAM',
    displayName: 'COOKIES & CREAM',
    color: 'bg-playful-pink',
    textColor: 'text-white',
    bestSeller: true,
    description: 'Classic cookies and cream flavor with real cookie pieces',
  },
  {
    id: 'peanut-crazy',
    name: 'PEANUT\nCRAZY',
    displayName: 'PEANUT CRAZY',
    color: 'bg-action-green',
    textColor: 'text-white',
    description: 'Rich peanut flavor packed with protein and crunch',
  },
  {
    id: 'choco-boom',
    name: 'CHOCO\nBOOM',
    displayName: 'CHOCO BOOM',
    color: 'bg-primary-yellow',
    textColor: 'text-white',
    bestSeller: true,
    description: 'Intense chocolate flavor that\'s both indulgent and healthy',
  },
];

export const PACK_OPTIONS: PackOption[] = [
  {
    id: 'trial-pack',
    size: '4-BOX PACK',
    boxes: 4,
    price: 19.99,
    originalPrice: 24.99,
    discountPercent: 20,
    pricePerServing: 1.99,
    savings: 'Try it first',
  },
  {
    id: 'standard-pack',
    size: '8-BOX PACK',
    boxes: 8,
    price: 34.99,
    originalPrice: 49.99,
    discountPercent: 30,
    pricePerServing: 1.19,
    popular: true,
    savings: 'Most popular',
  },
  {
    id: 'family-pack',
    size: '12-BOX PACK',
    boxes: 12,
    price: 49.99,
    originalPrice: 74.99,
    discountPercent: 35,
    pricePerServing: 0.99,
    savings: 'Best value',
  },
];

export const FREQUENCY_OPTIONS = [
  { id: 'monthly', label: 'Monthly', description: 'Delivered every month' },
  { id: 'biweekly', label: 'Every 2 weeks', description: 'Perfect for regular consumers' },
  { id: 'weekly', label: 'Weekly', description: 'Never run out' },
] as const;

export const SUBSCRIPTION_BENEFITS = [
  'Free shipping on all orders',
  'Cancel or pause anytime',
  '20% savings on every order',
  'Early access to new flavors',
  'Personalized recommendations',
] as const;

// Product nutrition facts
export const NUTRITION_FACTS = {
  protein: '11g per bowl',
  fiber: '9g per bowl',
  sugar: 'Only 3g added sugar',
  calories: '160 calories per serving',
} as const;

// Ingredient highlights
export const INGREDIENT_HIGHLIGHTS = [
  {
    id: 'protein',
    name: 'HIGH PROTEIN',
    subtitle: 'With 11g per bowl',
    benefits: ['Feel fuller for longer.', 'Build lean muscle.'],
    description: 'Plant-based protein from soybeans and nuts',
  },
  {
    id: 'fiber',
    name: 'FIBER RICH',
    subtitle: 'With 9g per bowl',
    benefits: ['Support digestive health.', 'Maintain steady energy.'],
    description: 'Prebiotic fiber from chicory root and oats',
  },
  {
    id: 'vitamins',
    name: 'VITAMIN PACKED',
    subtitle: 'Essential nutrients',
    benefits: ['Boost immune system.', 'Support overall wellness.'],
    description: 'Fortified with B vitamins and minerals',
  },
] as const;