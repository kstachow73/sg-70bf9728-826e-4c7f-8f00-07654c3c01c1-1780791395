
import { memo, ReactNode, Suspense, lazy } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

interface BundleOptimizerProps {
  children: ReactNode;
  fallback?: ReactNode;
  errorFallback?: ReactNode;
  chunkName?: string;
}

const ErrorFallback = ({ error, resetErrorBoundary }: any) => (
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

const BundleOptimizer = memo(function BundleOptimizer({
  children,
  fallback = <div className="animate-pulse bg-gray-200 h-32 rounded-lg" />,
  errorFallback = <ErrorFallback />,
  chunkName
}: BundleOptimizerProps) {
  return (
    <ErrorBoundary
      FallbackComponent={errorFallback as any}
      onReset={() => window.location.reload()}
    >
      <Suspense fallback={fallback}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
});

export default BundleOptimizer;

export const createLazyComponent = <T extends Record<string, any>>(
  importFn: () => Promise<{ default: React.ComponentType<T> }>,
  chunkName?: string
) => {
  return lazy(() => importFn());
};

export const withBundleOptimization = <P extends object>(
  Component: React.ComponentType<P>,
  options?: {
    fallback?: ReactNode;
    errorFallback?: ReactNode;
    chunkName?: string;
  }
) => {
  return memo((props: P) => (
    <BundleOptimizer {...options}>
      <Component {...props} />
    </BundleOptimizer>
  ));
};
