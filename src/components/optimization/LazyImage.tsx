
import { useState, useRef, useEffect, useCallback } from 'react';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  srcSet?: string;
  sizes?: string;
  placeholder?: string;
  blurDataURL?: string;
  onLoad?: () => void;
  onError?: () => void;
}

/**
 * Lazy loading image component using vanilla JavaScript
 * WordPress-compatible implementation
 */
export default function LazyImage({
  src,
  alt,
  className = '',
  width,
  height,
  srcSet,
  sizes,
  placeholder = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PC9zdmc+',
  blurDataURL,
  onLoad,
  onError
}: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  const loadImage = useCallback(() => {
    const img = imgRef.current;
    if (!img) return;

    const handleLoad = () => {
      setIsLoaded(true);
      onLoad?.();
    };

    const handleError = () => {
      setHasError(true);
      onError?.();
    };

    img.addEventListener('load', handleLoad);
    img.addEventListener('error', handleError);

    // Set the actual src to trigger loading
    if (srcSet) {
      img.srcset = srcSet;
    }
    img.src = src;

    return () => {
      img.removeEventListener('load', handleLoad);
      img.removeEventListener('error', handleError);
    };
  }, [src, srcSet, onLoad, onError]);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    // Check if IntersectionObserver is supported
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              loadImage();
              observer.unobserve(img);
            }
          });
        },
        {
          rootMargin: '50px 0px',
          threshold: 0.01
        }
      );

      observer.observe(img);

      return () => {
        observer.unobserve(img);
      };
    } else {
      // Fallback for browsers without IntersectionObserver
      loadImage();
    }
  }, [loadImage]);

  return (
    <div className={`lazy-image-container ${className}`}>
      <img
        ref={imgRef}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        src={placeholder}
        data-src={src}
        data-srcset={srcSet}
        className={`lazy-image ${isLoaded ? 'loaded' : ''} ${hasError ? 'error' : ''}`}
        style={{
          transition: 'opacity 0.3s ease',
          opacity: isLoaded ? 1 : 0.7,
          filter: isLoaded ? 'none' : 'blur(5px)',
          backgroundImage: blurDataURL ? `url(${blurDataURL})` : undefined,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      {!isLoaded && !hasError && (
        <div className="lazy-image-placeholder">
          <div className="animate-pulse bg-gray-200 w-full h-full rounded"></div>
        </div>
      )}
      
      {hasError && (
        <div className="lazy-image-error">
          <div className="bg-gray-100 w-full h-full rounded flex items-center justify-center">
            <span className="text-gray-400 text-sm">Failed to load image</span>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * WordPress Migration Instructions:
 * 
 * Replace this React component with the following HTML structure:
 * 
 * <div class="lazy-image-container">
 *   <img 
 *     class="lazy-image" 
 *     src="placeholder.jpg" 
 *     data-src="actual-image.jpg"
 *     data-srcset="image-320w.jpg 320w, image-640w.jpg 640w"
 *     alt="Image description"
 *     width="400" 
 *     height="300"
 *   />
 * </div>
 * 
 * The vanilla JavaScript lazy loader will automatically handle the loading.
 * 
 * For WordPress, you can create a shortcode:
 * 
 * [lazy_image src="image.jpg" alt="Description" width="400" height="300"]
 * 
 * PHP Implementation:
 * 
 * function lazy_image_shortcode($atts) {
 *   $atts = shortcode_atts(array(
 *     'src' => '',
 *     'alt' => '',
 *     'width' => '',
 *     'height' => '',
 *     'class' => ''
 *   ), $atts);
 *   
 *   return sprintf(
 *     '<img class="lazy-image %s" src="data:image/svg+xml;base64,..." data-src="%s" alt="%s" width="%s" height="%s" />',
 *     esc_attr($atts['class']),
 *     esc_url($atts['src']),
 *     esc_attr($atts['alt']),
 *     esc_attr($atts['width']),
 *     esc_attr($atts['height'])
 *   );
 * }
 * add_shortcode('lazy_image', 'lazy_image_shortcode');
 */
