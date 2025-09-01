/**
 * UI constants and configurations
 * Phase 4 Refactoring - Centralized UI constants
 */

// Breakpoints (matching Tailwind CSS)
export const BREAKPOINTS = {
  mobile: '320px',
  tablet: '768px',
  desktop: '1024px',
  wide: '1280px',
} as const;

// Animation durations (in milliseconds)
export const ANIMATION_DURATION = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const;

// Z-index layers
export const Z_INDEX = {
  dropdown: 1000,
  modal: 1050,
  toast: 1100,
  header: 1030,
  overlay: 1040,
} as const;

// Common spacing values (in pixels)
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
} as const;

// Button sizes
export const BUTTON_SIZES = {
  small: {
    padding: 'px-4 py-2',
    fontSize: 'text-sm',
    height: 'h-8',
  },
  medium: {
    padding: 'px-6 py-3',
    fontSize: 'text-base',
    height: 'h-10',
  },
  large: {
    padding: 'px-8 py-4',
    fontSize: 'text-lg',
    height: 'h-12',
  },
  icon: {
    padding: 'p-2',
    fontSize: 'text-base',
    height: 'h-10 w-10',
  },
} as const;

// Card variants
export const CARD_VARIANTS = [
  'benefit',
  'ingredient', 
  'testimonial',
  'flavor',
  'video',
  'pack',
  'product',
] as const;

// Rating configuration
export const RATING_CONFIG = {
  maxStars: 5,
  starSizes: {
    small: 'w-4 h-4',
    medium: 'w-5 h-5',
    large: 'w-6 h-6',
  },
} as const;

// Image placeholder dimensions
export const IMAGE_DIMENSIONS = {
  avatar: { width: 200, height: 250 },
  product: { width: 300, height: 400 },
  thumbnail: { width: 120, height: 160 },
  ingredient: { width: 120, height: 120 },
  hero: { width: 800, height: 600 },
} as const;

// Form validation messages
export const VALIDATION_MESSAGES = {
  required: 'This field is required',
  email: 'Please enter a valid email address',
  phone: 'Please enter a valid phone number',
  minLength: (min: number) => `Must be at least ${min} characters`,
  maxLength: (max: number) => `Must be no more than ${max} characters`,
  minValue: (min: number) => `Must be at least ${min}`,
  maxValue: (max: number) => `Must be no more than ${max}`,
} as const;

// Loading states
export const LOADING_STATES = {
  idle: 'idle',
  loading: 'loading',
  success: 'success',
  error: 'error',
} as const;

// Toast types
export const TOAST_TYPES = {
  success: 'success',
  error: 'error',
  warning: 'warning',
  info: 'info',
} as const;

// Mobile menu states
export const MENU_STATES = {
  closed: 'closed',
  opening: 'opening',
  open: 'open',
  closing: 'closing',
} as const;