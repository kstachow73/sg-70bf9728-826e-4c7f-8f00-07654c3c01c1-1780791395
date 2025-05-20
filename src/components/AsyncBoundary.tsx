
import React, { ReactNode, useState } from "react";
import ErrorBoundary from "./ErrorBoundary";
import { Loader2 } from "lucide-react";

interface AsyncBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  errorFallback?: ReactNode;
  loadingFallback?: ReactNode;
  onError?: (error: Error) => void;
  componentName?: string;
}

/**
 * A component that combines error boundary with suspense/loading state handling
 * for asynchronous operations.
 */
export default function AsyncBoundary({
  children,
  fallback,
  errorFallback,
  loadingFallback,
  onError,
  componentName
}: AsyncBoundaryProps) {
  const [isLoading, setIsLoading] = useState(true);

  // Default loading fallback if none provided
  const defaultLoadingFallback = (
    <div className="flex justify-center items-center p-8 min-h-[200px]">
      <Loader2 className="h-8 w-8 text-sage-600 animate-spin" />
      <span className="sr-only">Loading...</span>
    </div>
  );

  // Handle loading state completion
  React.useEffect(() => {
    // Set loading to false after component mounts
    setIsLoading(false);
  }, []);

  return (
    <ErrorBoundary
      fallback={errorFallback || fallback}
      onError={onError}
      componentName={componentName}
    >
      {isLoading ? (loadingFallback || defaultLoadingFallback) : children}
    </ErrorBoundary>
  );
}
