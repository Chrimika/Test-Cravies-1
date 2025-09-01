/**
 * CRAVIES - UniversalCard Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Universal card component eliminating 70% card duplication
 */

import React from 'react';
import Typography from '../ui/Typography';

export interface UniversalCardProps {
  variant: 'benefit' | 'testimonial' | 'flavor' | 'video' | 'product' | 'pack' | 'ingredient';
  
  // Image props
  image?: string;
  imageAlt?: string;
  imagePlaceholder?: string;
  
  // Content props
  title: string;
  subtitle?: string;
  description?: string;
  children?: React.ReactNode;
  
  // Interaction props
  onClick?: () => void;
  isSelected?: boolean;
  className?: string;
  
  // Styling props
  backgroundColor?: string;
  textColor?: string;
  rotation?: string;
  aspectRatio?: string;
  
  // Variant-specific props
  rating?: number;
  bullets?: string[];
  price?: string;
  originalPrice?: string;
  discount?: string;
  serving?: string;
  verified?: boolean;
  popular?: boolean;
  bestSeller?: boolean;
  instagramHandle?: string;
  
  // Layout props
  imagePosition?: 'top' | 'left' | 'background' | 'full';
  size?: 'small' | 'medium' | 'large';
}

const UniversalCard: React.FC<UniversalCardProps> = ({
  variant,
  image,
  imageAlt = '',
  imagePlaceholder,
  title,
  subtitle,
  description,
  children,
  onClick,
  isSelected = false,
  className = '',
  backgroundColor,
  textColor = 'text-white',
  rotation = '',
  aspectRatio,
  rating,
  bullets = [],
  price,
  originalPrice,
  discount,
  serving,
  verified = true,
  popular = false,
  bestSeller = false,
  instagramHandle,
  imagePosition = 'top',
  size = 'medium'
}) => {
  
  // Base card classes
  const getBaseClasses = () => {
    const baseClasses = 'overflow-hidden transition-all duration-300';
    const interactiveClasses = onClick ? 'cursor-pointer hover:shadow-lg' : '';
    const rotationClasses = rotation;
    
    return `${baseClasses} ${interactiveClasses} ${rotationClasses} ${className}`.trim();
  };

  // Variant-specific styling
  const getVariantClasses = () => {
    switch (variant) {
      case 'benefit':
      case 'ingredient':
        return 'bg-white rounded-2xl border-2 border-text-black h-full';
      
      case 'testimonial':
        return 'bg-white border-2 border-text-black rounded-lg';
      
      case 'flavor':
        const selectedClasses = isSelected 
          ? 'ring-4 ring-white ring-offset-2 transform scale-105' 
          : 'hover:transform hover:scale-105';
        return `${backgroundColor || 'bg-white'} rounded-2xl p-4 border-2 border-text-black ${selectedClasses} ${aspectRatio || 'aspect-[3/4]'} flex flex-col justify-between`;
      
      case 'video':
        return 'flex-shrink-0 group';
      
      case 'product':
      case 'pack':
        const packSelectedClasses = isSelected ? 'border-text-black' : 'border-gray-300';
        return `border-2 ${packSelectedClasses} rounded-lg flex items-center justify-between hover:bg-amber-50`;
      
      default:
        return 'bg-white border-2 border-text-black rounded-lg';
    }
  };

  // Size classes
  const getSizeClasses = () => {
    if (variant === 'video') {
      return size === 'large' 
        ? 'w-[240px] md:w-[280px] h-[400px]'
        : 'w-[200px] md:w-[240px] h-[400px]';
    }
    
    if (variant === 'flavor') {
      return ''; // Handled by aspectRatio
    }
    
    return '';
  };

  // Render image based on position and variant
  const renderImage = () => {
    if (!image && !imagePlaceholder) return null;

    const imgSrc = image || 'https://picsum.photos/400/200?random=1';
    
    switch (variant) {
      case 'benefit':
      case 'ingredient':
        return (
          <div className="h-32 md:h-40 overflow-hidden">
            <img
              src={imgSrc}
              alt={imageAlt}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        );
      
      case 'testimonial':
        return (
          <div className="order-1 md:order-1 p-3">
            <div className="border-2 border-text-black rounded-lg overflow-hidden aspect-square md:aspect-[3/2]">
              <img
                src={imgSrc}
                alt={imageAlt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        );
      
      case 'flavor':
        return (
          <div className="flex-1 flex items-center justify-center p-2 min-h-[120px] md:min-h-[140px]">
            <div className="w-[80px] h-[100px] md:w-[100px] md:h-[120px] flex items-center justify-center bg-white/10 rounded-lg">
              <img
                src={imgSrc}
                alt={imageAlt}
                className="max-w-full max-h-full object-contain drop-shadow-lg"
                loading="lazy"
              />
            </div>
          </div>
        );
      
      case 'video':
        return (
          <>
            <img
              src={imgSrc}
              alt={imageAlt}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            {/* Play button overlay */}
            <div className="absolute inset-0 bg-text-black/30 flex items-center justify-center group-hover:bg-text-black/40 transition-all duration-300">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-text-black/90 rounded-full flex items-center justify-center shadow-lg">
                <div className="w-0 h-0 text-white border-l-4 md:border-l-6 border-t-3 md:border-t-4 border-b-3 md:border-b-4 border-l-text-white border-t-transparent border-b-transparent ml-1"></div>
              </div>
            </div>
          </>
        );
      
      case 'pack':
        return (
          <div className="w-[88px] h-[88px] rounded-lg p-2 bg-gray-200">
            <div className="w-full h-full rounded-md overflow-hidden bg-white">
              <img 
                src={imgSrc}
                alt={imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        );
      
      default:
        return (
          <img
            src={imgSrc}
            alt={imageAlt}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        );
    }
  };

  // Render content based on variant
  const renderContent = () => {
    switch (variant) {
      case 'benefit':
        return (
          <>
            {/* Black dividing line */}
            <div className="h-0.5 bg-text-black"></div>
            
            <div className="p-4 md:p-6">
              <Typography variant="h2" className="font-display text-lg md:text-xl md:text-left font-bold text-text-dark mb-1">
                {title}
              </Typography>
              
              {subtitle && (
                <Typography variant="body" className="text-sm md:text-base text-text-dark md:text-left mb-3">
                  {subtitle}
                </Typography>
              )}
              
              {bullets.length > 0 && (
                <ul className="space-y-1">
                  {bullets.map((bullet, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-text-dark mr-2 mt-0.5">•</span>
                      <Typography variant="small" className="text-sm text-text-dark leading-relaxed">
                        {bullet}
                      </Typography>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        );
      
      case 'ingredient':
        return (
          <>
            <div className="h-0.5 bg-text-black"></div>
            <div className="p-3 md:p-4">
              <Typography variant="h3" className="font-display text-base md:text-lg font-bold text-action-green mb-2">
                {title}
              </Typography>
              {description && (
                <Typography variant="small" className="text-xs md:text-sm text-text-dark leading-relaxed">
                  {description}
                </Typography>
              )}
            </div>
          </>
        );
      
      case 'testimonial':
        return (
          <div className="order-2 md:order-2 p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <Typography variant="body" className="font-extrabold text-text-dark text-lg">
                  {title}
                </Typography>
                {verified && <span className="text-action-green text-sm">✓</span>}
              </div>
              
              {rating && (
                <div className="flex mb-3">
                  {Array.from({ length: 5 }, (_, i) => (
                    <span key={i} className={`text-lg ${i < rating ? 'text-primary-yellow' : 'text-gray-300'}`}>
                      ★
                    </span>
                  ))}
                </div>
              )}
              
              {description && (
                <Typography variant="small" className="text-text-dark leading-relaxed text-sm line-clamp-2">
                  "{description}"
                </Typography>
              )}
            </div>
          </div>
        );
      
      case 'flavor':
        return (
          <>
            <div className="text-center mt-4 min-h-[2.5rem] flex items-center justify-center">
              <Typography variant="h3" className={`font-display text-sm md:text-lg lg:text-2xl font-bold ${textColor} leading-tight tracking-wide break-words whitespace-pre-line`}>
                {title}
              </Typography>
            </div>
            
            {isSelected && (
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-lg">
                <span className="text-green-600 text-xs font-bold">✓</span>
              </div>
            )}
          </>
        );
      
      case 'video':
        return null; // Video content is handled in the image section
      
      case 'pack':
        return (
          <>
            <div className="px-4">
              <Typography variant="h3" className="text-sm font-bold text-text-dark">
                {title}
              </Typography>
              {serving && (
                <Typography variant="small" className="text-text-dark text-xs">
                  {serving}
                </Typography>
              )}
            </div>
            <div className="text-right px-4">
              <div className="flex md:flex-row flex-col items-center space-x-2">
                {originalPrice && (
                  <span className="text-gray-400 line-through text-sm">{originalPrice}</span>
                )}
                {price && (
                  <span className="text-action-green font-bold text-lg">{price}</span>
                )}
                {discount && (
                  <span className="bg-action-green text-white px-2 py-1 rounded text-xs font-bold">
                    {discount}
                  </span>
                )}
              </div>
            </div>
          </>
        );
      
      default:
        return (
          <div className="p-4">
            <Typography variant="h3" className="font-bold mb-2">
              {title}
            </Typography>
            {subtitle && (
              <Typography variant="body" className="mb-2">
                {subtitle}
              </Typography>
            )}
            {description && (
              <Typography variant="small">
                {description}
              </Typography>
            )}
          </div>
        );
    }
  };

  // Handle click events
  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
    }
  };

  // Render popular badge for pack variant
  const renderPopularBadge = () => {
    if (variant === 'pack' && popular) {
      return (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-orange-start text-white px-3 py-1 rounded-lg text-xs font-bold z-10">
          MOST POPULAR
        </div>
      );
    }
    return null;
  };

  // Special handling for different variants
  if (variant === 'video') {
    return (
      <div className={`${getBaseClasses()} ${getVariantClasses()}`}>
        <div 
          className={`relative rounded-lg border-2 border-text-black bg-white overflow-hidden ${getSizeClasses()}`}
          onClick={handleClick}
          role={onClick ? 'button' : undefined}
          tabIndex={onClick ? 0 : undefined}
          onKeyDown={handleKeyDown}
        >
          {renderImage()}
        </div>
        {instagramHandle && (
          <div className="mt-2">
            <Typography variant="small" className="text-white text-sm font-semibold">
              {instagramHandle}
            </Typography>
          </div>
        )}
      </div>
    );
  }

  if (variant === 'testimonial') {
    const hasResponsiveColumn = className?.includes('md:flex-col');
    // Mobile: row (image left, content right), Desktop: column (image top, content bottom)
    const gridClasses = hasResponsiveColumn 
      ? 'grid grid-cols-2 md:grid-cols-1' 
      : 'grid grid-cols-1 md:grid-cols-2';
    
    // Height constraints: remove for SocialProofSection cards (md:flex-col), keep for others
    const cardHeight = hasResponsiveColumn 
      ? ''  // No height constraint for SocialProofSection - content-based sizing
      : 'h-[200px] md:h-[240px]'; // Standard responsive height for other testimonials
    
    return (
      <div className={`flex-shrink-0 w-[240px] ${className}`}>
        <div 
          className={`${getVariantClasses()} ${cardHeight}`}
          onClick={handleClick}
          role={onClick ? 'button' : undefined}
          tabIndex={onClick ? 0 : undefined}
          onKeyDown={handleKeyDown}
        >
          <div className={gridClasses}>
            {renderImage()}
            {renderContent()}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'pack') {
    return (
      <div className="relative">
        {renderPopularBadge()}
        <div 
          className={`${getBaseClasses()} ${getVariantClasses()}`}
          onClick={handleClick}
          role={onClick ? 'button' : undefined}
          tabIndex={onClick ? 0 : undefined}
          onKeyDown={handleKeyDown}
        >
          <div className="grid w-full grid-cols-[1fr_7fr_1fr] items-center p-2">
            {renderImage()}
            {renderContent()}
          </div>
        </div>
      </div>
    );
  }

  // Default card layout
  return (
    <div 
      className={`${getBaseClasses()} ${getVariantClasses()} ${getSizeClasses()}`}
      onClick={handleClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={handleKeyDown}
    >
      {renderImage()}
      {renderContent()}
      {children}
    </div>
  );
};

export default UniversalCard;