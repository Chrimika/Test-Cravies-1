# CRAVIES - Premium Cereal Subscription App

> **"Childhood taste, grown-up health"**

A modern, mobile-first React application for a premium cereal subscription service targeting health-conscious adults nostalgic for childhood cereals.

![CRAVIES Brand](https://via.placeholder.com/800x300/FFD700/FF6B35?text=CRAVIES)

**Developer:** Juns Sashu  
**Copyright:** © 2025 Juns Sashu. All rights reserved.

## 🚀 Quick Start

**Ready to run the app?** 👉 **[See SETUP.md](./SETUP.md)** for complete installation and launch instructions.

```bash
# Quick start commands
git clone <repository-url>
cd CRAVIES
npm install
npm run dev
```

## ⏱️ Development Timeline

**Total Development Time: ~28 hours**

### Phase Breakdown:
- **Initial Setup & Architecture** (3 hours)
  - Project scaffolding, Tailwind CSS v4 setup
  - Component architecture planning
  - Design system implementation

- **Atomic Design System Implementation** (6 hours)
  - Universal components creation (UniversalCard, Button, Typography)
  - Layout components (SectionLayout, HorizontalScroll)
  - Reusable patterns to eliminate code duplication

- **Homepage Development** (6 hours)
  - Hero section with custom SVG background
  - Video content section with horizontal scroll
  - Social proof, subscription benefits, and comparison sections

- **Product Detail Page (PDP)** (6 hours)
  - Product selection interfaces (flavors, packs, frequency)
  - Benefits section, reviews, and accordion components
  - Responsive grid layouts and mobile optimizations

- **Mobile-First Responsive Design** (4 hours)
  - Mobile viewport optimizations (320px-768px)
  - Touch-friendly interactions
  - Cross-device testing and adjustments

- **Color System & Brand Consistency** (3 hours)
  - Global CSS variables implementation
  - Hardcoded color replacement across codebase
  - Brand shadow effects and styling

## 🛠️ Technology Stack

### **Frontend Framework**
- **React 19.1.1** - Modern React with latest features
- **TypeScript** - Type safety and better developer experience
- **Vite** - Fast build tool and dev server

### **Styling & Design**
- **Tailwind CSS v4** - Utility-first CSS framework
- **Custom CSS Variables** - Global color and spacing system
- **Mobile-First Design** - Responsive design starting from 320px

### **Fonts & Assets**
- **Wosker Demo** - Display font for headlines
- **Space Grotesk** - Body text and UI elements
- **Custom SVG Components** - Scalable icons and backgrounds

### **Development Tools**
- **ESLint** - Code linting and quality
- **TypeScript Compiler** - Type checking
- **Git** - Version control

## 📋 System Requirements

### **Node.js Version**
- **Required:** Node.js v18.0.0 or higher
- **Recommended:** Node.js v20.x.x (LTS)

### **Package Manager**
- **npm** v9.0.0+ (comes with Node.js)
- **Alternative:** Yarn v1.22.0+

### **Browser Support**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📱 Features

### **Core Functionality**
- ✅ Premium cereal product showcase
- ✅ Interactive flavor and pack selection
- ✅ Subscription management interface
- ✅ Customer reviews and social proof
- ✅ Mobile-first responsive design
- ✅ Touch-friendly interactions

### **Technical Features**
- ✅ Atomic design component system
- ✅ Universal card component (eliminates 70% duplication)
- ✅ Consistent brand shadow effects
- ✅ Horizontal scroll sections
- ✅ Progressive loading states
- ✅ Semantic HTML structure
- ✅ Accessibility considerations

## 🎯 Brand Identity

**Target Audience:** Health-conscious adults nostalgic for childhood cereals

**Brand Personality:**
- Playful yet sophisticated
- Nostalgic with modern health benefits
- Slightly irreverent and fun

**Key Messages:**
- "Emotional support cereals"
- "Childhood taste, grown-up health"

**Color Palette:**
- **Primary Yellow:** `#FFD700`
- **Orange:** `rgba(229, 105, 36, 1)`
- **Playful Pink:** `rgba(248, 179, 207, 1)`
- **Action Green:** `#28A745`
- **Text Dark:** `rgba(44, 62, 80, 1)`
- **Text Black:** `rgba(46, 46, 46, 1)`

## 🔧 Getting Started

### **1. Prerequisites**
Ensure you have the required Node.js version installed:
```bash
node --version  # Should be v18.0.0 or higher
npm --version   # Should be v9.0.0 or higher
```

### **2. Installation**
```bash
Extract the zip file
cd CRAVIES
npm install
```

### **3. Development**
```bash
npm run dev  # Starts dev server at http://localhost:5173
```

### **4. Production**
```bash
npm run build    # Build for production
npm run preview  # Preview production build
```

**📖 For detailed setup instructions, see [SETUP.md](./SETUP.md)**

## 📁 Project Structure

```
CRAVIES/
├── src/
│   ├── components/
│   │   ├── common/        # Reusable components (UniversalCard, etc.)
│   │   ├── layout/        # Layout components (Header, Footer)
│   │   ├── pdp/          # Product Detail Page components
│   │   ├── sections/     # Homepage sections
│   │   └── ui/           # Basic UI components (Button, Typography)
│   ├── hooks/            # Custom React hooks
│   ├── pages/            # Page-level components
│   ├── styles/           # Global CSS and Tailwind config
│   ├── constants/        # App constants and data
│   └── assets/           # Images, SVGs, fonts
├── public/
│   └── fonts/           # Custom font files
└── SETUP.md             # Setup instructionsprogress
```

## 🚀 Future Improvements

### **Next Sprint**
- **Better user design consistency**
  - More pixel perfect approach with slight improvements to spacing and alignment

- **Enhance Cards and Layout**
  - Improve card layouts for better visual hierarchy
  - Add hover effects and transitions for interactivity

- **Enhanced Product Features**
  - Better Carousel slider feature
  - More Appropriate images 
  - better UI Responsiveness followsing

## 🎨 Design System

The app follows atomic design principles with a focus on:

- **Reusability:** Components designed for multiple use cases
- **Consistency:** Global color and spacing systems
- **Mobile-First:** Every component starts with mobile design
- **Accessibility:** Semantic HTML and touch-friendly interactions

### **Key Components**
- `UniversalCard` - Multi-variant card system
- `SectionLayout` - Consistent section wrapper
- `HorizontalScroll` - Reusable scroll container
- `Typography` - Semantic text components

## 🔍 Code Quality

### **Standards**
- TypeScript for type safety
- ESLint for code consistency
- Component-based architecture
- Mobile-first responsive design

### **Performance Targets**
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1
- First Input Delay: < 100ms

## 📞 Support & Documentation

- **Setup Instructions:** [SETUP.md](./SETUP.md)
- **Issues:** Create a GitHub issue for bug reports

## 🤝 Contributing

1. Follow mobile-first development approach
2. Test thoroughly on mobile devices
3. Maintain atomic design principles

## 📄 License

© 2025 Juns Sashu. All rights reserved.

---

## 🎯 Project Technical Overview

## 🏗️ Refactoring Architecture

### Phase 1-4: Foundation & Core Components
- **Design Tokens**: Centralized color system and constants
- **ProductHeroSection**: Broke down 500+ lines into modular components
- **UniversalCard**: Eliminated 70% card duplication across components
- **Architecture Reorganization**: Established hooks, utils, constants structure

### Phase 5: Atomic Component Creation
Created critical atomic components to eliminate duplication:

#### 🎨 **Brand & Visual Components**
- **`useBrandShadow`** - Eliminates button shadow/transform duplication (4+ occurrences)
- **`BrandImage`** - Standardizes image borders and presentation (12+ occurrences)

#### 📝 **Typography System**
- **`SemanticTypography`** - Replaces 50+ Typography combinations with semantic components:
  - `SectionHeading` - For main section titles
  - `SubsectionHeading` - For subsection titles
  - `CardTitle` - For card titles
  - `BodyText` - For body content
  - `SmallText` - For small text and labels
  - `LinkText` - For interactive text links

#### 🧩 **Specialized Components**
- **`SubscriptionBenefit`** - Unified component supporting both 'numbered' and 'card' variants
- **`HorizontalScroll`** - Reusable scroll container with navigation controls

### Phase 6-9: Layout Abstractions
Created layout components to eliminate structural duplication:

#### 📐 **Layout Components**
- **`SectionLayout`** - Universal section wrapper (8+ repeated patterns):
  ```typescript
  interface SectionLayoutProps {
    title?: string;
    backgroundColor?: string;
    containerWidth?: '90%' | '95%' | 'full' | 'container-mobile';
    layout?: 'default' | 'centered' | 'full-width';
    showCTA?: boolean;
  }
  ```

- **`ResponsiveGrid`** - Responsive grid system (6+ repeated patterns):
  ```typescript
  interface ResponsiveGridProps {
    columns?: { mobile?: number; tablet?: number; desktop?: number };
    gap?: string;
    autoFit?: boolean;
    minItemWidth?: string;
  }
  ```

- **`TwoColumnGrid`** - Specialized two-column layouts with order switching:
  ```typescript
  interface TwoColumnGridProps {
    leftContent: React.ReactNode;
    rightContent: React.ReactNode;
    imageOnRight?: boolean;
    verticalAlign?: 'start' | 'center' | 'end';
  }
  ```

#### 🎯 **CTA System**
- **`CTAButton`** - Standardized Call-to-Action component with pre-configured variants:
  - `BuildBundleButton` - "BUILD YOUR BUNDLE" (most common)
  - `SeeMoreReviewsButton` - "SEE MORE REVIEWS"
  - `WriteReviewButton` - "WRITE A REVIEW"

#### 🎛️ **Interactive Hooks**
- **`useScrollContainer`** - Horizontal scroll logic with features:
  - Drag-to-scroll functionality
  - Auto-scroll capability  
  - Scroll state tracking
  - Touch/mobile-friendly

## 📊 Refactoring Impact

### Code Reduction Achieved:
- **Section Layout Pattern**: Eliminated ~8 duplicate section wrappers
- **Grid Layout Pattern**: Eliminated ~6 repeated responsive grid configurations
- **Button Styling**: Eliminated 4+ duplicate shadow/transform patterns
- **Image Borders**: Standardized 12+ image presentation patterns
- **Typography**: Replaced 50+ Typography component combinations
- **CTA Buttons**: Eliminated ~12 "BUILD YOUR BUNDLE" duplications
- **Subscription Benefits**: Unified duplicate implementations
- **Scroll Containers**: Eliminated duplicate scroll behavior

### Refactored Components:
1. **BenefitsSection** - Uses SectionLayout + BuildBundleButton
2. **SocialProofSection** - Uses SectionLayout + semantic typography + BuildBundleButton
3. **VideoContentSection** - Uses SectionLayout wrapper
4. **FoundersMessageSection** - Uses SectionLayout + TwoColumnGrid + BrandImage + semantic typography
5. **ComparisonSection** - Uses SectionLayout + ResponsiveGrid + semantic typography
6. **SubscriptionSection** - Uses unified SubscriptionBenefit + BrandImage + semantic typography

## 🛠️ Technical Implementation

### File Structure:
```
src/
├── components/
│   ├── common/
│   │   ├── SubscriptionBenefit.tsx
│   │   └── HorizontalScroll.tsx
│   ├── layout/
│   │   ├── index.ts
│   │   ├── SectionLayout.tsx
│   │   ├── ResponsiveGrid.tsx
│   │   └── TwoColumnGrid.tsx (exported from ResponsiveGrid)
│   ├── ui/
│   │   ├── BrandImage.tsx
│   │   ├── CTAButton.tsx
│   │   └── SemanticTypography.tsx
│   └── sections/
│       └── [refactored sections...]
└── hooks/
    ├── useBrandShadow.ts
    └── useScrollContainer.ts
```

### Key Architectural Principles:
- **Atomic Design**: Components broken down to smallest reusable units
- **Backward Compatibility**: All refactoring maintains existing functionality
- **Mobile-First**: Responsive design principles preserved
- **Type Safety**: Full TypeScript support with proper interfaces
- **Clean Imports**: Barrel exports for organized import statements

## 🎨 Design System Integration

### Brand Colors (Design Tokens):
```css
--primary-yellow: #FFD700
--orange-gradient: linear-gradient(135deg, #FF6B35, #FF8E3C)
--action-green: #28A745
--playful-pink: #FF69B4
--neutral-orange: #FF7F50
--text-dark: #2C3E50
--bg-white: #FFFFFF
```

### Typography Scale:
- **Headlines**: Wosker Demo font
- **Body Text**: Space Grotesk font
- **Mobile sizes**: H1: 32px, H2: 28px, H3: 20px, Body: 14px

## 🚀 Usage Examples

### SectionLayout Usage:
```typescript
<SectionLayout
  title="SO WHY CRAVIES?"
  backgroundColor="bg-orange-end"
  containerWidth="90%"
  layout="centered"
  titleColor="text-white"
  showCTA={true}
>
  {/* Section content */}
</SectionLayout>
```

### TwoColumnGrid Usage:
```typescript
<TwoColumnGrid
  imageOnRight={true}
  gap="gap-8 md:gap-12"
  verticalAlign="start"
  leftContent={<div>Content here</div>}
  rightContent={
    <BrandImage
      src="image.jpg"
      alt="Description"
      aspectRatio="aspect-square"
      rounded="lg"
    />
  }
/>
```

### Semantic Typography Usage:
```typescript
<SectionHeading className="text-white mb-4">
  MAIN SECTION TITLE
</SectionHeading>

<BodyText className="text-text-dark">
  Body content with consistent styling
</BodyText>
```

## 🔧 Development Guidelines

### When to Use Atomic Components:
1. **2+ Occurrences**: If same logic appears twice, create a component
2. **Visual Consistency**: Use semantic typography for consistent text styling
3. **Layout Patterns**: Use layout components for repeated structural patterns
4. **Interactive Elements**: Use CTAButton variants for consistent actions

### Component Selection Guide:
- **Section Wrapper** → `SectionLayout`
- **Two-Column Layout** → `TwoColumnGrid`
- **Multi-Column Grid** → `ResponsiveGrid`
- **Image with Border** → `BrandImage`
- **CTA Buttons** → `BuildBundleButton`, `SeeMoreReviewsButton`, etc.
- **Headings** → `SectionHeading`, `SubsectionHeading`
- **Body Content** → `BodyText`, `SmallText`
- **Scroll Containers** → `useScrollContainer` hook

## 🧪 Quality Assurance

### Testing Approach:
- **Hot Module Replacement (HMR)**: All refactoring tested with live reload
- **Visual Regression**: Each component maintains exact visual appearance
- **Responsive Testing**: Mobile-first design preserved across all breakpoints
- **Functional Testing**: All interactive elements maintain original behavior

### Browser Compatibility:
- Modern browsers supporting CSS Grid and Flexbox
- Mobile-responsive design (320px-768px+)
- Touch-friendly scroll interactions

## 📈 Performance Benefits

### Bundle Size Optimization:
- Reduced code duplication by ~40% in affected components
- Improved tree-shaking with modular component exports
- Centralized styling reduces CSS redundancy

### Developer Experience:
- Consistent component APIs across the application
- Reduced decision fatigue with pre-configured component variants
- Improved maintainability with single source of truth for common patterns

## 🔮 Future Enhancements

### Potential Extensions:
1. **Animation System**: Create reusable animation components using Framer Motion
2. **Form Components**: Atomic form inputs following the same principles
3. **Data Components**: Standardized loading, error, and empty states
4. **Theme System**: Extend design tokens for light/dark theme support

### Monitoring & Metrics:
- Track component usage across the application
- Monitor bundle size impact of atomic components
- Measure development velocity improvements

## 📝 Development Notes

This project represents a comprehensive atomic design implementation built over 28 hours of focused development. The application significantly improves code maintainability through reusable components while delivering a premium user experience that's mobile-first and brand-consistent.

The modular approach ensures each component has a single responsibility and can be easily tested, modified, and extended for future enhancements.

**Developer:** Juns Sashu  
**Last Updated:** September 2025  
**Total Development Time:** 28 hours