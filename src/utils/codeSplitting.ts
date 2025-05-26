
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
      return <div className="animate-pulse bg-gray-200 rounded h-10 w-full">Loading...</div>;
    },
    ssr: false,
  });

  const WrappedComponent: FC = (props) => (
    <Suspense fallback={<div className="animate-pulse bg-gray-200 rounded h-10 w-full">Loading...</div>}>
      <DynamicComponent {...props} />
    </Suspense>
  );

  return WrappedComponent;
}

/**
 * Create a dynamic component with enhanced error handling
 * @param importPath - path to the component to import
 * @param fallback - optional fallback component while loading
 */
export const createDynamicComponent = <T extends ComponentType<any>>(
  importPath: string,
  fallback?: () => JSX.Element
) => {
  return dynamic(() => import(importPath).catch(error => {
    console.error(`Failed to load component from ${importPath}:`, error);
    return { default: () => <div>Failed to load component</div> };
  }), {
    loading: fallback || (() => <div className="animate-pulse bg-gray-200 rounded h-20 w-full" />),
    ssr: false
  });
};

/**
 * Create a named chunk import for better debugging
 * @param chunkName - name of the chunk for debugging
 */
export const createChunkedImport = (chunkName: string) => {
  return (importFn: () => Promise<any>) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`Loading chunk: ${chunkName}`);
    }
    return importFn();
  };
};

/**
 * Preload a component to improve perceived performance
 * @param importFn - function to import the component
 */
export const preloadComponent = async (
  importFn: () => Promise<{ default: ComponentType<any> }>
) => {
  try {
    await importFn();
  } catch (error) {
    console.warn('Failed to preload component:', error);
  }
};

/**
 * Create route-based code splitting for better performance
 * @param routes - record of routes and their import functions
 */
export const createRouteBasedSplit = (routes: Record<string, () => Promise<any>>) => {
  const splitRoutes: Record<string, ComponentType> = {};
  
  Object.entries(routes).forEach(([route, importFn]) => {
    const DynamicComponent = dynamic(importFn, { 
      loading: () => <div className="animate-pulse bg-gray-200 rounded h-20 w-full" />,
      ssr: false 
    });
    splitRoutes[route] = DynamicComponent;
  });
  
  return splitRoutes;
};

/**
 * Bundle analyzer utilities for performance monitoring
 */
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

/**
 * Higher-order component that adds error boundary to a component
 * @param Component - component to wrap with error boundary
 * @param fallback - optional fallback component to show on error
 */
export const withErrorBoundary = <P extends object>(
  Component: ComponentType<P>,
  fallback?: ComponentType<{ error: Error }>
) => {
  const ErrorBoundaryWrapper = (props: P) => {
    try {
      return <Component {...props} />;
    } catch (error) {
      if (fallback) {
        const FallbackComponent = fallback;
        return <FallbackComponent error={error as Error} />;
      }
      return <div className="p-4 border border-red-300 bg-red-50 text-red-700 rounded">
        Something went wrong loading this component.
      </div>;
    }
  };
  
  return ErrorBoundaryWrapper;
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
