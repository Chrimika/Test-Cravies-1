import { useMemo } from 'react';

/**
 * Custom hook for managing image placeholders with consistent seeding
 * Extends the ImagePlaceholder utility functions with React-specific optimizations
 */

interface ImageOptions {
  width?: number;
  height?: number;
  blur?: boolean;
  grayscale?: boolean;
}

export const useImagePlaceholder = () => {
  // Memoized image generation functions to prevent unnecessary re-renders
  const getImageByDescription = useMemo(() => {
    return (description: string, width: number = 300, height: number = 200, options?: ImageOptions) => {
      // Create consistent seed from description
      const seed = description.toLowerCase().split('').reduce((acc, char) => {
        return acc + char.charCodeAt(0);
      }, 0) % 1000;
      
      return getImageBySeed(seed, width, height, options);
    };
  }, []);

  const getImageBySeed = useMemo(() => {
    return (seed: number, width: number = 300, height: number = 200, options?: ImageOptions) => {
      let url = `https://picsum.photos/${width}/${height}?random=${seed}`;
      
      if (options?.blur) url += '&blur=2';
      if (options?.grayscale) url += '&grayscale';
      
      return url;
    };
  }, []);

  // Predefined image categories for consistency
  const getProductImage = useMemo(() => {
    return (productId: string, width: number = 300, height: number = 200) => {
      const productSeeds: Record<string, number> = {
        'honey-crunch': 101,
        'cookies-cream': 102,
        'peanut-crazy': 103,
        'choco-boom': 104,
        'default': 100,
      };
      
      const seed = productSeeds[productId] || productSeeds.default;
      return getImageBySeed(seed, width, height);
    };
  }, [getImageBySeed]);

  const getPersonImage = useMemo(() => {
    return (personId: string, width: number = 200, height: number = 250) => {
      const personSeeds: Record<string, number> = {
        'sarah-m': 201,
        'alex-k': 202,
        'jamie-l': 203,
        'default': 200,
      };
      
      const seed = personSeeds[personId] || personSeeds.default;
      return getImageBySeed(seed, width, height);
    };
  }, [getImageBySeed]);

  const getIngredientImage = useMemo(() => {
    return (ingredientId: string, width: number = 120, height: number = 120) => {
      const ingredientSeeds: Record<string, number> = {
        'protein': 301,
        'fiber': 302,
        'vitamins': 303,
        'minerals': 304,
        'default': 300,
      };
      
      const seed = ingredientSeeds[ingredientId] || ingredientSeeds.default;
      return getImageBySeed(seed, width, height);
    };
  }, [getImageBySeed]);

  return {
    getImageByDescription,
    getImageBySeed,
    getProductImage,
    getPersonImage,
    getIngredientImage,
  };
};

export default useImagePlaceholder;