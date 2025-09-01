# UniversalCard Component - Phase 3 Refactoring

## Overview

This directory contains the UniversalCard component system that eliminates 70% of code duplication across 8+ card implementations in the CRAVIES app.

## Components

### 1. UniversalCard.tsx
The main universal card component that supports 7 different variants:
- `benefit` - Benefit cards with image, title, subtitle, and bullet points
- `ingredient` - Ingredient cards with image, title, and description
- `testimonial` - Customer testimonial cards with image, name, rating, and review
- `flavor` - Flavor selection cards with colored backgrounds and product images
- `video` - Video content cards with play button overlay and Instagram handles
- `pack` - Product pack cards with pricing information and selection states
- `product` - Generic product cards (extensible for future use)

### 2. ImagePlaceholder.tsx
Centralized image management using Lorem Picsum with consistent seeds:
- `getImageByDescription()` - Maps descriptive strings to consistent image seeds
- `getImageBySeed()` - Direct seed-based image generation
- Consistent image mapping across all card types

### 3. RatingStars.tsx
Reusable star rating component:
- Configurable rating scale (default 5 stars)
- Multiple sizes: small, medium, large
- Customizable colors for filled/empty states
- Optional rating display (4.5/5)

### 4. UniversalCardDemo.tsx
Comprehensive demo showcasing all card variants and their capabilities.

## Refactoring Results

### Before Refactor
- **8+ separate card components** across multiple files
- **~70% code duplication** for styling, layout, and interactions
- **Inconsistent image handling** with multiple helper functions
- **Scattered rating implementations**

### After Refactor
- **1 UniversalCard component** handling all variants
- **Centralized styling and behavior**
- **Consistent image management system**
- **Reusable supporting components**

### Files Refactored
1. `BenefitsSection.tsx` - Now uses `variant="benefit"`
2. `PDPBenefitsSection.tsx` - Now uses `variant="ingredient"`
3. `SocialProofSection.tsx` - Now uses `variant="testimonial"`
4. `FlavorSelection.tsx` - Now uses `variant="flavor"`
5. `VideoContentSection.tsx` - Now uses `variant="video"`
6. `ProductPackSelection.tsx` - Now uses `variant="pack"`

## Usage Examples

### Benefit Card
```tsx
<UniversalCard
  variant="benefit"
  title="HIGH PROTEIN"
  subtitle="With 11g per bowl"
  bullets={['Feel fuller for longer.', 'Build lean muscle.']}
  image={getImageByDescription('Protein-rich soybeans/nuts')}
  imageAlt="Protein-rich soybeans/nuts"
  rotation="-rotate-[2deg]"
/>
```

### Testimonial Card
```tsx
<UniversalCard
  variant="testimonial"
  title="SARAH M."
  description="Didn't expect to fall in love with cereal. But here we are."
  image={getImageByDescription('Person with glasses smiling', 200, 250)}
  imageAlt="Person with glasses smiling"
  rating={5}
  verified={true}
/>
```

### Flavor Card (Interactive)
```tsx
<UniversalCard
  variant="flavor"
  title="HONEY\nCRUNCH"
  image={getImageByDescription('honey-crunch', 120, 160)}
  imageAlt="Honey Crunch cereal box"
  backgroundColor="bg-neutral-orange"
  textColor="text-white"
  isSelected={selectedFlavor === 'honey-crunch'}
  onClick={() => handleFlavorSelect('honey-crunch')}
  aspectRatio="aspect-[3/4]"
/>
```

### Video Card
```tsx
<UniversalCard
  variant="video"
  title="CRAVIES box opening"
  image={getImageByDescription('CRAVIES box opening', 300, 400)}
  imageAlt="CRAVIES box opening"
  instagramHandle="@PSEUDO_INSTA"
/>
```

### Pack Card
```tsx
<UniversalCard
  variant="pack"
  title="8-BOX PACK"
  image="https://picsum.photos/60/80?random=103"
  serving="$1.19/serving"
  price="34€"
  originalPrice="68,00€"
  discount="-20%"
  popular={true}
  isSelected={true}
  onClick={() => handlePackSelect(2)}
/>
```

## Design Tokens Integration

All components use design tokens from `src/styles/globals.css`:
- Colors: `--color-primary-yellow`, `--color-action-green`, etc.
- Typography: Wosker Demo for headings, Space Grotesk for body text
- Spacing: Mobile-first spacing scale
- Border radius: Consistent card styling

## Accessibility Features

- **Keyboard navigation** support with proper tabIndex and onKeyDown
- **ARIA labels** and semantic HTML structure
- **Screen reader friendly** with descriptive alt text
- **High contrast** mode support through design tokens
- **Touch-friendly** interactive elements (minimum 44px)

## Mobile-First Design

- **Responsive breakpoints** following the design system
- **Mobile-optimized** touch targets and spacing
- **Flexible layouts** that work across all screen sizes
- **Progressive enhancement** from mobile to desktop

## Performance Considerations

- **Lazy loading** images with proper loading attributes
- **Optimized re-renders** using React.memo and proper keys
- **Minimal bundle impact** through tree-shaking support
- **Consistent image caching** via centralized URL generation

## Future Extensibility

The UniversalCard is designed to be easily extended:
- Add new variants by extending the `variant` union type
- New props can be added without breaking existing implementations
- Supporting components can be enhanced independently
- Styling can be modified through design tokens

## Import Usage

```tsx
// Import the complete system
import { UniversalCard, getImageByDescription, RatingStars } from '../common';

// Or import individually
import UniversalCard from '../common/UniversalCard';
import { getImageByDescription } from '../common/ImagePlaceholder';
import RatingStars from '../common/RatingStars';
```

This refactoring provides a maintainable, consistent, and scalable card system that reduces development time and ensures design consistency across the entire CRAVIES application.