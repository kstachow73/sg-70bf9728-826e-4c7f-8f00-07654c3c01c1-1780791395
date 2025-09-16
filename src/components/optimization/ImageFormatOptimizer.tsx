
import { useState, useEffect } from 'react';
import Image from 'next/image';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
  fill?: boolean;
}

export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
  sizes,
  fill = false
}: OptimizedImageProps) {
  const [imageSrc, setImageSrc] = useState(src);
  const [isWebPSupported, setIsWebPSupported] = useState(false);
  const [isAVIFSupported, setIsAVIFSupported] = useState(false);

  useEffect(() => {
    // Check WebP support
    const checkWebP = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    };

    // Check AVIF support
    const checkAVIF = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      try {
        return canvas.toDataURL('image/avif').indexOf('data:image/avif') === 0;
      } catch {
        return false;
      }
    };

    setIsWebPSupported(checkWebP());
    setIsAVIFSupported(checkAVIF());
  }, []);

  useEffect(() => {
    // Convert image format based on browser support
    if (src.includes('unsplash.com') || src.includes('images.')) {
      let optimizedSrc = src;
      
      if (isAVIFSupported) {
        optimizedSrc = src.replace(/\.(jpg|jpeg|png)/, '.avif');
        if (src.includes('unsplash.com')) {
          optimizedSrc = `${src}&fm=avif&q=80`;
        }
      } else if (isWebPSupported) {
        optimizedSrc = src.replace(/\.(jpg|jpeg|png)/, '.webp');
        if (src.includes('unsplash.com')) {
          optimizedSrc = `${src}&fm=webp&q=80`;
        }
      }
      
      setImageSrc(optimizedSrc);
    }
  }, [src, isWebPSupported, isAVIFSupported]);

  const imageProps = {
    src: imageSrc,
    alt,
    className,
    priority,
    sizes: sizes || '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
    onError: () => setImageSrc(src), // Fallback to original on error
    ...(fill ? { fill: true } : { width, height })
  };

  return <Image {...imageProps} />;
}

// Hook for converting existing images to optimized formats
export const useImageOptimization = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const optimizeImages = () => {
      const images = document.querySelectorAll('img[src*="unsplash"], img[src*="images."]');
      
      images.forEach((img) => {
        const htmlImg = img as HTMLImageElement;
        const originalSrc = htmlImg.src;
        
        // Create a test image to check format support
        const testWebP = document.createElement('img');
        testWebP.alt = ''; // Add empty alt for decorative test image
        testWebP.onload = () => {
          if (testWebP.width > 0 && testWebP.height > 0) {
            if (originalSrc.includes('unsplash.com')) {
              htmlImg.src = `${originalSrc}&fm=webp&q=80`;
            }
          }
        };
        testWebP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
      });
    };

    // Run optimization after page load
    if (document.readyState === 'complete') {
      optimizeImages();
    } else {
      window.addEventListener('load', optimizeImages);
      return () => window.removeEventListener('load', optimizeImages);
    }
  }, []);
};