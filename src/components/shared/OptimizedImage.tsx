
import React, { useState, useEffect } from "react";
import Image, { ImageProps } from "next/image";
import { debounce } from "@/utils/performanceUtils";

interface OptimizedImageProps extends Omit<ImageProps, "onLoad" | "onError"> {
  fallbackSrc?: string;
  lowQualitySrc?: string;
  lazyLoad?: boolean;
  threshold?: number;
  rootMargin?: string;
  blurEffect?: boolean;
  loadingIndicator?: React.ReactNode;
  onLoadingComplete?: (result: { naturalWidth: number; naturalHeight: number }) => void;
  className?: string;
  containerClassName?: string;
}

/**
 * Enhanced image component with optimization features
 * 
 * @param src - Image source
 * @param alt - Image alt text
 * @param width - Image width
 * @param height - Image height
 * @param fallbackSrc - Fallback image source if main image fails to load
 * @param lowQualitySrc - Low quality image to show while main image loads
 * @param lazyLoad - Whether to lazy load the image
 * @param threshold - Intersection observer threshold
 * @param rootMargin - Intersection observer root margin
 * @param blurEffect - Whether to apply blur effect while loading
 * @param loadingIndicator - Custom loading indicator
 * @param onLoadingComplete - Callback when image loading completes
 * @param className - Image class name
 * @param containerClassName - Container class name
 * @param props - Other image props
 */
export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  fallbackSrc,
  lowQualitySrc,
  lazyLoad = true,
  threshold = 0.1,
  rootMargin = "0px 0px 200px 0px",
  blurEffect = true,
  loadingIndicator,
  onLoadingComplete,
  className = "",
  containerClassName = "",
  ...props
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [isVisible, setIsVisible] = useState(!lazyLoad);
  const [currentSrc, setCurrentSrc] = useState(lowQualitySrc || src);
  
  // Set up intersection observer for lazy loading
  useEffect(() => {
    if (!lazyLoad || isVisible) return;
    
    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      });
    };
    
    const observer = new IntersectionObserver(handleIntersection, {
      threshold,
      rootMargin
    });
    
    const element = document.getElementById(`image-container-${alt.replace(/\s+/g, '-').toLowerCase()}`);
    if (element) {
      observer.observe(element);
    }
    
    return () => {
      observer.disconnect();
    };
  }, [lazyLoad, isVisible, threshold, rootMargin, alt]);
  
  // Handle image load
  const handleLoad = debounce((result: { naturalWidth: number; naturalHeight: number }) => {
    setIsLoading(false);
    if (onLoadingComplete) {
      onLoadingComplete(result);
    }
  }, 100);
  
  // Handle image error
  const handleError = () => {
    setIsError(true);
    setIsLoading(false);
    if (fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    }
  };
  
  // Update current src when visible
  useEffect(() => {
    if (isVisible && lowQualitySrc) {
      setCurrentSrc(src);
    }
  }, [isVisible, lowQualitySrc, src]);
  
  return (
    <div 
      id={`image-container-${alt.replace(/\s+/g, '-').toLowerCase()}`}
      className={`relative overflow-hidden ${containerClassName}`}
      style={{ width: typeof width === 'number' ? `${width}px` : width, height: typeof height === 'number' ? `${height}px` : height }}
      aria-busy={isLoading}
    >
      {isVisible && (
        <>
          <Image
            src={currentSrc}
            alt={alt}
            width={typeof width === 'number' ? width : parseInt(width as string, 10)}
            height={typeof height === 'number' ? height : parseInt(height as string, 10)}
            className={`
              ${className}
              ${isLoading && blurEffect ? 'blur-sm' : 'blur-0'}
              ${isLoading ? 'scale-105' : 'scale-100'}
              transition-all duration-300
            `}
            onLoadingComplete={handleLoad}
            onError={handleError}
            loading={lazyLoad ? "lazy" : "eager"}
            {...props}
          />
          
          {isLoading && loadingIndicator && (
            <div className="absolute inset-0 flex items-center justify-center">
              {loadingIndicator}
            </div>
          )}
          
          {isError && !fallbackSrc && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-500">
              <span>Image failed to load</span>
            </div>
          )}
        </>
      )}
      
      {!isVisible && (
        <div 
          className="w-full h-full bg-gray-100 animate-pulse"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
