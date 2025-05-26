
import { lazy, ComponentType } from 'react';
import dynamic from 'next/dynamic';
import { DynamicOptionsLoadingProps } from 'next/dynamic';

interface LazyComponentOptions {
  loading?: (props: DynamicOptionsLoadingProps) => React.ReactNode;
  ssr?: boolean;
}

// Loading spinner component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center p-4">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sage-600"></div>
  </div>
);

export const createLazyComponent = <T extends ComponentType<any>>(
  importFn: () => Promise<{ default: T }>,
  options: LazyComponentOptions = {}
) => {
  const { loading, ssr = true } = options;
  
  return dynamic(importFn, {
    loading: loading || (() => <LoadingSpinner />),
    ssr
  });
};

export const lazyLoadComponent = <T extends ComponentType<any>>(
  importFn: () => Promise<{ default: T }>,
  fallback?: (props: DynamicOptionsLoadingProps) => React.ReactNode
) => {
  const LoadingFallback = fallback || ((props: DynamicOptionsLoadingProps) => <LoadingSpinner />);
  
  return dynamic(importFn, {
    loading: LoadingFallback,
    ssr: false
  });
};

export const createChunkedImport = (chunkName: string) => {
  return (importFn: () => Promise<any>) => {
    return importFn();
  };
};

export const preloadComponent = async (
  importFn: () => Promise<{ default: ComponentType<any> }>
) => {
  try {
    await importFn();
  } catch (error) {
    console.warn('Failed to preload component:', error);
  }
};

export const createRouteBasedSplit = (routes: Record<string, () => Promise<any>>) => {
  const splitRoutes: Record<string, ComponentType> = {};
  
  Object.entries(routes).forEach(([route, importFn]) => {
    splitRoutes[route] = createLazyComponent(importFn, { ssr: false });
  });
  
  return splitRoutes;
};

export const bundleAnalyzer = {
  logBundleSize: (componentName: string, size: number) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`Bundle size for ${componentName}: ${size}KB`);
    }
  },
  
  trackLoadTime: (componentName: string, startTime: number) => {
    if (process.env.NODE_ENV === 'development') {
      const loadTime = performance.now() - startTime;
      console.log(`Load time for ${componentName}: ${loadTime.toFixed(2)}ms`);
    }
  }
};

// Fixed: Named export instead of anonymous default
export const codeSplittingUtils = {
  createLazyComponent,
  lazyLoadComponent,
  createChunkedImport,
  preloadComponent,
  createRouteBasedSplit,
  bundleAnalyzer
};

export default codeSplittingUtils;
