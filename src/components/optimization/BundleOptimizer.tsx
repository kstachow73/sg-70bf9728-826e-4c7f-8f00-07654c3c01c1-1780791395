
import { memo, ReactNode, Suspense, lazy } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

interface BundleOptimizerProps {
  children: ReactNode;
  fallback?: ReactNode;
  errorFallback?: React.ComponentType<any>;
  chunkName?: string;
}

const DefaultErrorFallback = memo(function DefaultErrorFallback({ error, resetErrorBoundary }: any) {
  return (
    <div className="p-4 border border-red-200 rounded-lg bg-red-50">
      <h3 className="text-red-800 font-semibold">Something went wrong</h3>
      <p className="text-red-600 text-sm mt-1">{error.message}</p>
      <button 
        onClick={resetErrorBoundary}
        className="mt-2 px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
      >
        Try again
      </button>
    </div>
  );
});

const BundleOptimizer = memo(function BundleOptimizer({
  children,
  fallback = <div className="animate-pulse bg-gray-200 h-32 rounded-lg" />,
  errorFallback = DefaultErrorFallback,
  chunkName
}: BundleOptimizerProps) {
  return (
    <ErrorBoundary
      FallbackComponent={errorFallback}
      onReset={() => window.location.reload()}
    >
      <Suspense fallback={fallback}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
});

export default BundleOptimizer;

// Named wrapper component for display name
const LazyComponentWrapper = memo(function LazyComponentWrapper<P extends object>({
  Component,
  props,
  ...rest
}: {
  Component: React.ComponentType<P>;
  props: P;
  [key: string]: any;
}) {
  return (
    <BundleOptimizer {...rest}>
      <Component {...props} />
    </BundleOptimizer>
  );
});

export const createLazyComponent = <P extends object>(
  importFn: () => Promise<{ default: React.ComponentType<P> }>,
  chunkName?: string
) => {
  const LazyComponent = lazy(importFn);
  
  const WrappedComponent = memo(function WrappedComponent(props: P) {
    return (
      <BundleOptimizer chunkName={chunkName}>
        <LazyComponent {...props} />
      </BundleOptimizer>
    );
  });
  
  return WrappedComponent;
};

export const withBundleOptimization = <P extends object>(
  Component: React.ComponentType<P>,
  options?: {
    fallback?: ReactNode;
    errorFallback?: React.ComponentType<any>;
    chunkName?: string;
  }
) => {
  const WrappedComponent = memo(function WrappedComponent(props: P) {
    return (
      <LazyComponentWrapper
        Component={Component}
        props={props}
        {...options}
      />
    );
  });
  
  return WrappedComponent;
};
