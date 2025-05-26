
import { memo, Suspense, lazy, ComponentType } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

interface LazyComponentWrapperProps {
  fallback?: React.ReactNode;
  errorFallback?: React.ComponentType<any>;
  children: React.ReactNode;
}

const DefaultFallback = memo(function DefaultFallback() {
  return <div className="animate-pulse bg-gray-200 h-32 rounded-lg" />;
});

const DefaultErrorFallback = memo(function DefaultErrorFallback({ error, resetErrorBoundary }: any) {
  return (
    <div className="p-4 border border-red-200 rounded-lg bg-red-50">
      <h3 className="text-red-800 font-semibold">Component failed to load</h3>
      <p className="text-red-600 text-sm mt-1">{error.message}</p>
      <button 
        onClick={resetErrorBoundary}
        className="mt-2 px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
      >
        Retry
      </button>
    </div>
  );
});

const LazyComponentWrapper = memo(function LazyComponentWrapper({
  fallback = <DefaultFallback />,
  errorFallback = DefaultErrorFallback,
  children
}: LazyComponentWrapperProps) {
  return (
    <ErrorBoundary FallbackComponent={errorFallback}>
      <Suspense fallback={fallback}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
});

export default LazyComponentWrapper;

// Wrapper component with display name
const OptimizedLazyComponent = memo(function OptimizedLazyComponent<P extends object>({
  LazyComponent,
  props,
  options
}: {
  LazyComponent: ComponentType<P>;
  props: P;
  options?: {
    fallback?: React.ReactNode;
    errorFallback?: React.ComponentType<any>;
  };
}) {
  return (
    <LazyComponentWrapper {...options}>
      <LazyComponent {...props} />
    </LazyComponentWrapper>
  );
});

// Utility function to create optimized lazy components
export const createOptimizedLazyComponent = <P extends object>(
  importFn: () => Promise<{ default: ComponentType<P> }>,
  options?: {
    fallback?: React.ReactNode;
    errorFallback?: React.ComponentType<any>;
  }
) => {
  const LazyComponent = lazy(importFn);
  
  const WrappedComponent = memo(function WrappedComponent(props: P) {
    return (
      <OptimizedLazyComponent
        LazyComponent={LazyComponent}
        props={props}
        options={options}
      />
    );
  });
  
  return WrappedComponent;
};

// Wrapper for performance optimization HOC
const PerformanceOptimizedComponent = memo(function PerformanceOptimizedComponent<P extends object>({
  Component,
  props,
  fallback
}: {
  Component: ComponentType<P>;
  props: P;
  fallback?: React.ReactNode;
}) {
  return (
    <LazyComponentWrapper fallback={fallback}>
      <Component {...props} />
    </LazyComponentWrapper>
  );
});

// HOC for performance optimization
export const withPerformanceOptimization = <P extends object>(
  Component: ComponentType<P>,
  options?: {
    memo?: boolean;
    lazy?: boolean;
    fallback?: React.ReactNode;
  }
) => {
  const { memo: useMemo = true, lazy: useLazy = false, fallback } = options || {};
  
  let OptimizedComponent = Component;
  
  if (useMemo) {
    OptimizedComponent = memo(OptimizedComponent);
  }
  
  if (useLazy) {
    const WrappedComponent = memo(function WrappedComponent(props: P) {
      return (
        <PerformanceOptimizedComponent
          Component={OptimizedComponent}
          props={props}
          fallback={fallback}
        />
      );
    });
    
    return WrappedComponent;
  }
  
  return OptimizedComponent;
};
