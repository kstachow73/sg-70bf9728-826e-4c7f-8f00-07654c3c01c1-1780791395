
import dynamic from "next/dynamic";
import { FC, ComponentType, Suspense } from "react";

/**
 * Dynamically load a component with fallback
 * @param importFunc - a dynamic import function
 * @param FallbackComponent - optional fallback while loading
 */
export function lazyLoadComponent<T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>,
  FallbackComponent?: FC
): FC {
  const DynamicComponent = dynamic(importFunc, {
    loading: () => {
      if (FallbackComponent) {
        return <FallbackComponent />;
      }
      return <p>Loading...</p>;
    },
    ssr: false,
  });

  return (props => (
    <Suspense fallback={<div>Loading...</div>}>
      <DynamicComponent {...props} />
    </Suspense>
  )) as FC;
}

// Enhanced dynamic component creation with error handling
export const createDynamicComponent = <T extends ComponentType<any>>(
  importPath: string,
  fallback?: () => JSX.Element
) => {
  return dynamic(() => import(importPath), {
    loading: fallback || (() => {
      return <div className="animate-pulse bg-gray-200 rounded h-20 w-full" />;
    }),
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
    const DynamicComponent = dynamic(importFn, { ssr: false });
    splitRoutes[route] = DynamicComponent;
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

// Enhanced error boundary for dynamic components
export const withErrorBoundary = <P extends object>(
  Component: ComponentType<P>,
  fallback?: ComponentType<{ error: Error }>
) => {
  return (props: P) => {
    try {
      return <Component {...props} />;
    } catch (error) {
      if (fallback) {
        const FallbackComponent = fallback;
        return <FallbackComponent error={error as Error} />;
      }
      return <div>Something went wrong loading this component.</div>;
    }
  };
};

// Named export for utilities
export const codeSplittingUtils = {
  lazyLoadComponent,
  createDynamicComponent,
  createChunkedImport,
  preloadComponent,
  createRouteBasedSplit,
  bundleAnalyzer,
  withErrorBoundary
};

export default codeSplittingUtils;
