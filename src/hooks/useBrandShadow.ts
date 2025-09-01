/**
 * useBrandShadow Hook - Brand Shadow Styling
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Custom hook for consistent CRAVIES brand shadow styling
 * Eliminates duplication of shadow/transform classes across button components
 */
export const useBrandShadow = (size: 'small' | 'large' = 'large') => {
  const shadowClasses = size === 'small' 
    ? 'shadow-[-2px_2px_0px_0px_var(--color-text-black)] hover:shadow-[-1px_1px_0px_0px_var(--color-text-black)] hover:translate-x-[1px] hover:translate-y-[1px] active:shadow-[0px_0px_0px_0px_var(--color-text-black)] active:translate-x-[2px] active:translate-y-[2px]'
    : 'shadow-[-4px_4px_0px_0px_var(--color-text-black)] hover:shadow-[-2px_2px_0px_0px_var(--color-text-black)] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-[0px_0px_0px_0px_var(--color-text-black)] active:translate-x-[4px] active:translate-y-[4px]';
  
  const baseBrandClasses = 'transition-all duration-200 border-2 border-text-black';
  
  return { 
    shadowClasses,
    baseBrandClasses,
    fullBrandClasses: `${baseBrandClasses} ${shadowClasses}`
  };
};

export default useBrandShadow;