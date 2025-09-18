import React, { useEffect, useState } from 'react';

interface PerformanceMetrics {
  loadTime: number;
  firstPaint: number;
  firstContentfulPaint: number;
  largestContentfulPaint: number;
  cumulativeLayoutShift: number;
  firstInputDelay: number;
}

interface PerformanceMonitorProps {
  onMetricsCollected?: (metrics: PerformanceMetrics) => void;
  reportingEndpoint?: string;
}

export default function PerformanceMonitor({ 
  onMetricsCollected, 
  reportingEndpoint 
}: PerformanceMonitorProps) {
  const [metrics, setMetrics] = useState<Partial<PerformanceMetrics>>({});

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let observer: PerformanceObserver;

    const collectMetrics = () => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      const paintEntries = performance.getEntriesByType('paint');
      
      const newMetrics: Partial<PerformanceMetrics> = {};

      // Basic load time
      if (navigation) {
        newMetrics.loadTime = navigation.loadEventEnd - navigation.fetchStart;
      }

      // Paint metrics
      paintEntries.forEach(entry => {
        if (entry.name === 'first-paint') {
          newMetrics.firstPaint = entry.startTime;
        } else if (entry.name === 'first-contentful-paint') {
          newMetrics.firstContentfulPaint = entry.startTime;
        }
      });

      setMetrics(newMetrics);
      
      if (onMetricsCollected && Object.keys(newMetrics).length > 0) {
        onMetricsCollected(newMetrics as PerformanceMetrics);
      }
    };

    // Collect Core Web Vitals
    try {
      observer = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          const updatedMetrics = { ...metrics };

          if (entry.entryType === 'largest-contentful-paint') {
            updatedMetrics.largestContentfulPaint = entry.startTime;
          } else if (entry.entryType === 'layout-shift' && !(entry as any).hadRecentInput) {
            updatedMetrics.cumulativeLayoutShift = 
              (updatedMetrics.cumulativeLayoutShift || 0) + (entry as any).value;
          } else if (entry.entryType === 'first-input') {
            updatedMetrics.firstInputDelay = (entry as any).processingStart - entry.startTime;
          }

          setMetrics(updatedMetrics);
          
          if (onMetricsCollected) {
            onMetricsCollected(updatedMetrics as PerformanceMetrics);
          }
        });
      });

      observer.observe({ entryTypes: ['largest-contentful-paint', 'layout-shift', 'first-input'] });
    } catch (error) {
      console.warn('PerformanceObserver not supported', error);
    }

    // Initial metrics collection
    setTimeout(collectMetrics, 100);

    // Report metrics after page load
    const reportMetrics = () => {
      if (reportingEndpoint && Object.keys(metrics).length > 0) {
        fetch(reportingEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            url: window.location.href,
            userAgent: navigator.userAgent,
            metrics,
            timestamp: Date.now(),
          }),
        }).catch(error => {
          console.warn('Failed to report performance metrics:', error);
        });
      }
    };

    // Report metrics on page unload
    window.addEventListener('beforeunload', reportMetrics);

    // Cleanup
    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('beforeunload', reportMetrics);
    };
  }, [onMetricsCollected, reportingEndpoint, metrics]);

  // Render performance indicators in development
  if (process.env.NODE_ENV === 'development') {
    return (
      <div className="fixed bottom-4 right-4 bg-black bg-opacity-75 text-white p-2 rounded text-xs z-50">
        <div>Load: {metrics.loadTime ? `${Math.round(metrics.loadTime)}ms` : 'N/A'}</div>
        <div>FCP: {metrics.firstContentfulPaint ? `${Math.round(metrics.firstContentfulPaint)}ms` : 'N/A'}</div>
        <div>LCP: {metrics.largestContentfulPaint ? `${Math.round(metrics.largestContentfulPaint)}ms` : 'N/A'}</div>
        <div>CLS: {metrics.cumulativeLayoutShift ? metrics.cumulativeLayoutShift.toFixed(3) : 'N/A'}</div>
        <div>FID: {metrics.firstInputDelay ? `${Math.round(metrics.firstInputDelay)}ms` : 'N/A'}</div>
      </div>
    );
  }

  return null;
}