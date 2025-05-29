
import { useCallback, useEffect, useState } from "react";
import { performanceUtils, preloadResource } from "@/utils/performanceOptimizer";

interface PerformanceMetrics {
  fcp: number;
  lcp: number;
  fid: number;
  cls: number;
  ttfb: number;
}

interface OptimizedPerformanceHook {
  metrics: PerformanceMetrics;
  trackEvent: (eventName: string, eventData?: Record<string, any>) => void;
  preloadResource: (href: string, as: string) => void;
  optimizeCallback: <T extends (...args: any[]) => any>(callback: T, delay: number) => T;
}

export const useOptimizedPerformance = (): OptimizedPerformanceHook => {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fcp: 0,
    lcp: 0,
    fid: 0,
    cls: 0,
    ttfb: 0
  });

  // Use the resource preloader hook
  performanceUtils.useResourcePreloader();

  // Track custom events with performance timing
  const trackEvent = useCallback((eventName: string, eventData?: Record<string, any>) => {
    if (typeof window === 'undefined') return;

    const timing = performance.now();
    
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`[Performance] ${eventName}:`, { timing, ...eventData });
    }

    // Here you could send to an analytics service
    // analytics.trackEvent(eventName, { timing, ...eventData });
  }, []);

  // Optimize callbacks with debounce
  const optimizeCallback = useCallback(<T extends (...args: any[]) => any>(
    callback: T,
    delay: number
  ): T => {
    return performanceUtils.useDebounce(callback, delay);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Get TTFB from navigation timing API
    const getTTFB = () => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      if (navigation) {
        setMetrics(prev => ({
          ...prev,
          ttfb: navigation.responseStart - navigation.requestStart
        }));
      }
    };

    // Try to get TTFB immediately
    getTTFB();

    // Get performance metrics from the monitoring hook
    const performanceMetrics = performanceUtils.usePerformanceMonitor();
    
    // Update metrics when performance monitor updates
    const intervalId = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        fcp: performanceMetrics.fcp || prev.fcp,
        lcp: performanceMetrics.lcp || prev.lcp,
        fid: performanceMetrics.fid || prev.fid,
        cls: performanceMetrics.cls || prev.cls
      }));
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return {
    metrics,
    trackEvent,
    preloadResource,
    optimizeCallback
  };
};

export default useOptimizedPerformance;
