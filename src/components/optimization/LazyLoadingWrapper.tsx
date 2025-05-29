
import { useEffect, useRef } from 'react';
import VanillaLazyLoader from '@/utils/vanillaLazyLoading';

interface LazyLoadingWrapperProps {
  children: React.ReactNode;
  className?: string;
  component?: string;
  threshold?: number;
  rootMargin?: string;
  fallback?: React.ReactNode;
}

/**
 * React wrapper for vanilla lazy loading
 * This component bridges React and vanilla JS lazy loading
 * Can be easily removed when migrating to WordPress
 */
export default function LazyLoadingWrapper({
  children,
  className = '',
  component,
  threshold = 0.01,
  rootMargin = '50px 0px',
  fallback
}: LazyLoadingWrapperProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const lazyLoaderRef = useRef<VanillaLazyLoader | null>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    // Initialize lazy loader if not already done
    if (!lazyLoaderRef.current) {
      lazyLoaderRef.current = new VanillaLazyLoader({
        threshold,
        rootMargin
      });
    }

    const element = elementRef.current;

    // Set up data attributes for vanilla lazy loading
    if (component) {
      element.dataset.component = component;
    }

    // Observe the element
    lazyLoaderRef.current.observe(element);

    // Listen for lazy load events
    const handleLazyLoaded = () => {
      // Component has been lazy loaded
      console.log('Component lazy loaded:', component);
    };

    const handleLazyLoadError = (event: CustomEvent) => {
      console.error('Lazy load error:', event.detail);
    };

    element.addEventListener('lazyLoaded', handleLazyLoaded);
    element.addEventListener('lazyLoadError', handleLazyLoadError as EventListener);

    return () => {
      if (lazyLoaderRef.current) {
        lazyLoaderRef.current.unobserve(element);
      }
      element.removeEventListener('lazyLoaded', handleLazyLoaded);
      element.removeEventListener('lazyLoadError', handleLazyLoadError as EventListener);
    };
  }, [component, threshold, rootMargin]);

  return (
    <div
      ref={elementRef}
      className={`lazy-load ${className}`}
      data-component={component}
    >
      {/* Show fallback while loading */}
      <div className="lazy-content">
        {children}
      </div>
      {fallback && (
        <div className="lazy-fallback hidden">
          {fallback}
        </div>
      )}
    </div>
  );
}

/**
 * WordPress Migration Note:
 * 
 * When migrating to WordPress, replace this React component with:
 * 
 * <div class="lazy-load" data-component="component-name">
 *   <div class="lazy-content">
 *     <!-- Your content here -->
 *   </div>
 * </div>
 * 
 * The vanilla JavaScript lazy loader will handle the rest automatically.
 */
