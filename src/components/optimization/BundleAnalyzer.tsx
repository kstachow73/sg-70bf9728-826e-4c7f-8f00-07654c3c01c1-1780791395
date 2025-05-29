
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import heavy components
const HeavyComponent = dynamic(() => import('@/components/heavy/HeavyComponent'), {
  loading: () => <div className="animate-pulse bg-gray-200 h-32 rounded"></div>,
  ssr: false
});

const ChartComponent = dynamic(() => import('@/components/charts/ChartComponent'), {
  loading: () => <div className="animate-pulse bg-gray-200 h-64 rounded"></div>
});

export default function BundleAnalyzer() {
  const [bundleInfo, setBundleInfo] = useState({
    totalSize: 0,
    gzippedSize: 0,
    chunks: []
  });

  useEffect(() => {
    // Analyze bundle size in development
    if (process.env.NODE_ENV === 'development') {
      analyzeBundleSize();
    }
  }, []);

  const analyzeBundleSize = async () => {
    try {
      // Get bundle information from webpack stats
      const response = await fetch('/_next/static/chunks/webpack-stats.json');
      if (response.ok) {
        const stats = await response.json();
        setBundleInfo({
          totalSize: calculateTotalSize(stats),
          gzippedSize: calculateGzippedSize(stats),
          chunks: extractChunkInfo(stats)
        });
      }
    } catch (error) {
      console.log('Bundle analysis not available in production');
    }
  };

  const calculateTotalSize = (stats: any) => {
    return stats.assets?.reduce((total: number, asset: any) => total + asset.size, 0) || 0;
  };

  const calculateGzippedSize = (stats: any) => {
    return Math.round(calculateTotalSize(stats) * 0.3); // Estimate 30% compression
  };

  const extractChunkInfo = (stats: any) => {
    return stats.chunks?.map((chunk: any) => ({
      id: chunk.id,
      size: chunk.size,
      files: chunk.files
    })) || [];
  };

  // Code splitting utilities
  const splitComponent = (importFn: () => Promise<any>, fallback?: React.ComponentType) => {
    return dynamic(importFn, {
      loading: fallback || (() => <div className="loading-skeleton h-32 rounded"></div>),
      ssr: false
    });
  };

  // Lazy load images
  const LazyImage = splitComponent(() => import('@/components/shared/LazyImage'));

  // Lazy load complex forms
  const ContactForm = splitComponent(() => import('@/components/forms/ContactForm'));

  // Lazy load charts and visualizations
  const PerformanceChart = splitComponent(() => import('@/components/charts/PerformanceChart'));

  return (
    <div className="bundle-analyzer">
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg border z-50">
          <h3 className="font-bold text-sm mb-2">Bundle Analysis</h3>
          <div className="text-xs space-y-1">
            <div>Total: {(bundleInfo.totalSize / 1024).toFixed(1)}KB</div>
            <div>Gzipped: {(bundleInfo.gzippedSize / 1024).toFixed(1)}KB</div>
            <div>Chunks: {bundleInfo.chunks.length}</div>
          </div>
        </div>
      )}
    </div>
  );
}

// Bundle optimization utilities
export const bundleOptimizations = {
  // Preload critical chunks
  preloadCriticalChunks: () => {
    if (typeof window !== 'undefined') {
      const criticalChunks = [
        '/_next/static/chunks/pages/index.js',
        '/_next/static/chunks/pages/_app.js'
      ];

      criticalChunks.forEach(chunk => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = chunk;
        link.as = 'script';
        document.head.appendChild(link);
      });
    }
  },

  // Lazy load non-critical components
  lazyLoadComponent: (importFn: () => Promise<any>) => {
    return dynamic(importFn, {
      loading: () => <div className="animate-pulse bg-gray-200 h-32 rounded"></div>,
      ssr: false
    });
  },

  // Split vendor chunks
  splitVendorChunks: () => {
    // This would be configured in next.config.js
    return {
      webpack: (config: any) => {
        config.optimization.splitChunks = {
          chunks: 'all',
          cacheGroups: {
            vendor: {
              test: /[\\/]node_modules[\\/]/,
              name: 'vendors',
              chunks: 'all',
            },
            common: {
              name: 'common',
              minChunks: 2,
              chunks: 'all',
              enforce: true,
            },
          },
        };
        return config;
      }
    };
  }
};

// Hook for bundle optimization
export const useBundleOptimization = () => {
  useEffect(() => {
    // Preload critical resources
    bundleOptimizations.preloadCriticalChunks();

    // Monitor bundle performance
    if ('performance' in window) {
      const observer = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          if (entry.entryType === 'navigation') {
            console.log('Bundle load time:', entry.loadEventEnd - entry.loadEventStart);
          }
        });
      });
      observer.observe({ entryTypes: ['navigation'] });
    }
  }, []);
};
