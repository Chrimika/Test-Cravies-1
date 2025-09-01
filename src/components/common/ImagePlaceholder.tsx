/**
 * CRAVIES - Image Placeholder Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Placeholder component for images with loading states
 */

import React from 'react';

interface ImagePlaceholderProps {
  imageDescription: string;
  seed?: number;
  width?: number;
  height?: number;
  className?: string;
  alt?: string;
}

// Helper function to get images using Lorem Picsum with consistent seeds
const getImageBySeed = (seed: number, width: number = 400, height: number = 200) => {
  return `https://picsum.photos/${width}/${height}?random=${seed}`;
};

// Helper function to get images by description with predefined seeds
const getImageByDescription = (description: string, width: number = 400, height: number = 200) => {
  const imageMap: Record<string, number> = {
    // Ingredient images
    'Protein-rich soybeans/nuts': 1,
    'Low-carb cocoa powder': 2,
    'Natural sweetener ingredients': 3,
    'Soy protein beans': 10,
    'Cacao powder': 11,
    'Agave syrup': 12,
    'Chicory inulin': 13,
    
    // Customer images
    'Person with glasses smiling': 30,
    'Person holding CRAVIES boxes': 31,
    'Happy customer with cereal': 32,
    'Smiling customer': 33,
    'Customer enjoying breakfast': 34,
    'Person with curly hair': 35,
    
    // Video/lifestyle images
    'CRAVIES box opening': 10,
    'Cereal bowl with berries': 11,
    'Hands eating cereal': 12,
    'Yellow bowl with cereal': 13,
    'Person enjoying CRAVIES': 14,
    'Morning cereal ritual': 15,
    'CRAVIES with milk pouring': 16,
    'Colorful cereal close-up': 17,
    'Happy breakfast moment': 18,
    'CRAVIES lifestyle shot': 19,
    
    // Product images
    'honey-crunch': 20,
    'cookies-cream': 21,
    'peanut-crazy': 22,
    'choco-boom': 23,
    
    // Pack images
    'product-pack': 103,
    'CHOCO BOOM': 104,
    'COOKIES & CREAM': 105,
    'PEANUT CRAZY': 106,
    'HONEY CRUNCH': 107,
  };
  
  const seed = imageMap[description] || Math.abs(description.split('').reduce((a, b) => a + b.charCodeAt(0), 0)) % 100;
  return getImageBySeed(seed, width, height);
};

const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
  imageDescription,
  seed,
  width = 400,
  height = 200,
  className = '',
  alt
}) => {
  const imageSrc = seed 
    ? getImageBySeed(seed, width, height)
    : getImageByDescription(imageDescription, width, height);
  
  const imageAlt = alt || imageDescription;
  
  return (
    <img
      src={imageSrc}
      alt={imageAlt}
      className={className}
      loading="lazy"
    />
  );
};

export default ImagePlaceholder;

// Helper function exports for use in other components
export { getImageBySeed, getImageByDescription };