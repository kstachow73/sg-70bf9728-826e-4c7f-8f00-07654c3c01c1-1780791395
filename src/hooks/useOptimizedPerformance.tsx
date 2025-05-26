
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useDebounce, useThrottle, useIntersectionObserver } from '@/utils/performanceOptimizer';

export const useOptimizedPerformance = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  // Intersection observer for lazy loading
  const isIntersecting = useIntersectionObserver(elementRef, {
    threshold: 0.1,
    rootMargin: '50px'
  });

  // Debounced search handler
  const debouncedSearch = useDebounce('', 300);

  // Throttled scroll handler
  const throttledScroll = useThrottle((e: Event) => {
    // Handle scroll events
  }, 100);

  // Optimized state updates
  const updateVisibility = useCallback((visible: boolean) => {
    setIsVisible(visible);
  }, []);

  // Memoized expensive calculations
  const expensiveCalculation = useMemo(() => {
    // Perform expensive operations here
    return { result: 'calculated' };
  }, []);

  // Effect for intersection observer
  useEffect(() => {
    if (isIntersecting) {
      updateVisibility(true);
    }
  }, [isIntersecting, updateVisibility]);

  // Cleanup effect
  useEffect(() => {
    return () => {
      // Cleanup any subscriptions or timers
    };
  }, []);

  return {
    elementRef,
    isVisible,
    isLoading,
    setIsLoading,
    debouncedSearch,
    throttledScroll,
    expensiveCalculation,
    isIntersecting
  };
};

export const usePerformanceOptimizedComponent = <T extends object>(
  Component: React.ComponentType<T>
) => {
  return useCallback((props: T) => {
    return <Component {...props} />;
  }, [Component]);
};

export const useResourcePreloader = (resources: string[]) => {
  const [loadedResources, setLoadedResources] = useState<Set<string>>(new Set());

  useEffect(() => {
    const preloadResource = async (url: string) => {
      try {
        if (url.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
          // Preload image
          const img = new Image();
          img.onload = () => {
            setLoadedResources(prev => new Set(prev).add(url));
          };
          img.src = url;
        } else if (url.match(/\.(js|css)$/i)) {
          // Preload script or stylesheet
          const link = document.createElement('link');
          link.rel = 'preload';
          link.href = url;
          link.as = url.endsWith('.js') ? 'script' : 'style';
          link.onload = () => {
            setLoadedResources(prev => new Set(prev).add(url));
          };
          document.head.appendChild(link);
        }
      } catch (error) {
        console.warn(`Failed to preload resource: ${url}`, error);
      }
    };

    resources.forEach(preloadResource);
  }, [resources]);

  return loadedResources;
};
