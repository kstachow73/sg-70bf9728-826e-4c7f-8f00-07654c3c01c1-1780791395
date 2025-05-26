
import { lazy, ComponentType } from 'react';
import dynamic from 'next/dynamic';

interface LazyComponentOptions {
  loading?: () => React.ReactNode;
  ssr?: boolean;
}

export const createLazyComponent = <T extends ComponentType<any>>(
  importFn: () => Promise<{ default: T }>,
  options: LazyComponentOptions = {}
) => {
  const { loading, ssr = true } = options;
  
  return dynamic(importFn, {
    loading: loading || (() => null),
    ssr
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

// Named export for the code splitting utilities
export const codeSplittingUtils = {
  createLazyComponent,
  createChunkedImport,
  preloadComponent,
  createRouteBasedSplit,
  bundleAnalyzer
};

export default codeSplittingUtils;
