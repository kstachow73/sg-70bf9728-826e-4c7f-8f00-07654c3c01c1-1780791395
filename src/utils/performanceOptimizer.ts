
import { useCallback, useRef, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';

// Performance monitoring utilities
export const measurePerformance = (name: string, fn: () => void) => {
  if (typeof window !== 'undefined' && 'performance' in window) {
    const start = performance.now();
    fn();
    const end = performance.now();
    console.log(`${name} took ${end - start} milliseconds`);
  } else {
    fn();
  }
};

// Debounce hook with proper dependency management
export const useDebounce = <T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T => {
  const timeoutRef = useRef<NodeJS.Timeout>();
  const callbackRef = useRef(callback);
  
  // Update callback ref when callback changes
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);
  
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useCallback(
    ((...args: Parameters<T>) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        callbackRef.current(...args);
      }, delay);
    }) as T,
    [delay] // Only delay in dependencies, callback handled via ref
  );
};

// Throttle hook with proper dependency management
export const useThrottle = <T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T => {
  const lastRun = useRef(Date.now());
  const callbackRef = useRef(callback);
  
  // Update callback ref when callback changes
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);
  
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useCallback(
    ((...args: Parameters<T>) => {
      if (Date.now() - lastRun.current >= delay) {
        callbackRef.current(...args);
        lastRun.current = Date.now();
      }
    }) as T,
    [delay] // Only delay in dependencies, callback handled via ref
  );
};

// Memoized value hook with proper dependency handling
export const useMemoizedValue = <T>(
  factory: () => T,
  deps: React.DependencyList
): T => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(factory, deps); // Use deps directly with eslint disable for intentional pattern
};

// Performance optimization for scroll events
export const useOptimizedScroll = (callback: (scrollY: number) => void, delay = 16) => {
  const callbackRef = useRef(callback);
  
  // Update callback ref when callback changes
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);
  
  const optimizedCallback = useThrottle(
    (scrollY: number) => callbackRef.current(scrollY),
    delay
  );
  
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const handleScroll = () => {
      optimizedCallback(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [optimizedCallback]);
};

// Performance optimization for resize events
export const useOptimizedResize = (callback: (width: number, height: number) => void, delay = 100) => {
  const callbackRef = useRef(callback);
  
  // Update callback ref when callback changes
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);
  
  const optimizedCallback = useDebounce(
    (width: number, height: number) => callbackRef.current(width, height),
    delay
  );
  
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const handleResize = () => {
      optimizedCallback(window.innerWidth, window.innerHeight);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [optimizedCallback]);
};

// Intersection Observer hook for lazy loading
export const useIntersectionObserver = (
  elementRef: React.RefObject<Element>,
  options: IntersectionObserverInit = {}
) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const optionsRef = useRef(options);
  
  // Update options ref when options change
  useEffect(() => {
    optionsRef.current = options;
  }, [options]);
  
  useEffect(() => {
    if (!elementRef.current || typeof window === 'undefined') return;
    
    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      optionsRef.current
    );
    
    observer.observe(elementRef.current);
    
    return () => observer.disconnect();
  }, [elementRef]);
  
  return isIntersecting;
};

// Preload critical resources
export const preloadResource = (href: string, as: string) => {
  if (typeof document === 'undefined') return;
  
  const link = document.createElement('link');
  link.rel = 'preload';
  link.href = href;
  link.as = as;
  document.head.appendChild(link);
};

// Bundle size optimization utilities
export const dynamicImport = <T>(importFn: () => Promise<T>) => {
  return importFn();
};

// Memory optimization
export const useMemoryOptimization = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const cleanup = () => {
      // Clear any cached data that's no longer needed
      if ('caches' in window) {
        caches.keys().then(names => {
          names.forEach(name => {
            if (name.includes('old-') || name.includes('temp-')) {
              caches.delete(name);
            }
          });
        });
      }
    };
    
    // Run cleanup on page unload
    window.addEventListener('beforeunload', cleanup);
    return () => window.removeEventListener('beforeunload', cleanup);
  }, []);
};

// Route prefetching optimization
export const usePrefetchRoutes = (routes: string[]) => {
  const router = useRouter();
  const routesRef = useRef(routes);
  
  // Update routes ref when routes change
  useEffect(() => {
    routesRef.current = routes;
  }, [routes]);
  
  useEffect(() => {
    routesRef.current.forEach(route => {
      router.prefetch(route);
    });
  }, [router]);
};

// Image optimization hook
export const useImageOptimization = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Enable native lazy loading for images
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            img.src = img.dataset.src || '';
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
          }
        });
      });
      
      images.forEach(img => imageObserver.observe(img));
      
      return () => imageObserver.disconnect();
    }
  }, []);
};

// Performance monitoring with proper TypeScript types
export const usePerformanceMonitoring = () => {
  const [metrics, setMetrics] = useState({
    fcp: 0,
    lcp: 0,
    fid: 0,
    cls: 0
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !('performance' in window)) return;
    
    // Monitor Core Web Vitals with proper type checking
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.entryType === 'largest-contentful-paint') {
          setMetrics(prev => ({ ...prev, lcp: entry.startTime }));
        }
        if (entry.entryType === 'first-input' && 'processingStart' in entry) {
          const fidEntry = entry as PerformanceEventTiming;
          setMetrics(prev => ({ ...prev, fid: fidEntry.processingStart - fidEntry.startTime }));
        }
        if (entry.entryType === 'layout-shift' && 'value' in entry) {
          const clsEntry = entry as PerformanceEntry & { value: number };
          setMetrics(prev => ({ ...prev, cls: clsEntry.value }));
        }
      });
    });
    
    observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift'] });
    
    return () => observer.disconnect();
  }, []);

  return metrics;
};

// Resource preloader hook
export const useResourcePreloader = () => {
  useEffect(() => {
    // Preload critical resources
    preloadResource('/fonts/main.woff2', 'font');
    preloadResource('/images/hero-bg.webp', 'image');
  }, []);

  return { preloadResource };
};

// Export performance utilities object for backward compatibility
export const performanceUtils = {
  measurePerformance,
  preloadResource,
  dynamicImport,
  useResourcePreloader,
  usePerformanceMonitor: usePerformanceMonitoring,
  useDebounce,
  useThrottle
};

// Additional utility functions
export const optimizeImageLoading = () => {
  if (typeof window === 'undefined') return;
  
  // Enable native lazy loading for images
  const images = document.querySelectorAll('img[data-src]');
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target as HTMLImageElement;
          img.src = img.dataset.src || '';
          img.classList.remove('lazy');
          imageObserver.unobserve(img);
        }
      });
    });
    
    images.forEach(img => imageObserver.observe(img));
  }
};
