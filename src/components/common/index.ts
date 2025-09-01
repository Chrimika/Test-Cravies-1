// Universal Card System - Phase 3 Refactoring
// Eliminates 70% code duplication across 8+ card implementations

export { default as UniversalCard } from './UniversalCard';
export { default as ImagePlaceholder, getImageBySeed, getImageByDescription } from './ImagePlaceholder';
export { default as RatingStars } from './RatingStars';
export { default as UniversalCardDemo } from './UniversalCardDemo';
export { default as SubscriptionBenefit } from './SubscriptionBenefit';

export type { UniversalCardProps } from './UniversalCard';