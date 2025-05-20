
"use client";

import { useState, useEffect, ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import ErrorBoundary from "@/components/ErrorBoundary";

interface ClientOnlyWithFallbackProps {
  children: ReactNode;
  fallback?: ReactNode;
  skeletonHeight?: string;
  skeletonClassName?: string;
  errorFallback?: ReactNode;
  componentName?: string;
  onError?: (error: Error) => void;
}

/**
 * Enhanced client-only wrapper with fallback and error handling
 * Prevents hydration errors by only rendering on the client
 * Provides skeleton loading state and error boundary
 */
export default function ClientOnlyWithFallback({
  children,
  fallback,
  skeletonHeight = "h-40",
  skeletonClassName = "",
  errorFallback,
  componentName,
  onError
}: ClientOnlyWithFallbackProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const defaultFallback = (
    <div className={`w-full ${skeletonHeight} ${skeletonClassName}`}>
      <Skeleton className="w-full h-full rounded-md" />
    </div>
  );

  const defaultErrorFallback = (
    <div className="p-4 text-center text-sage-600 bg-sage-50/50 rounded-md border border-sage-200">
      <p className="font-medium">Something went wrong loading this component.</p>
      <p className="text-sm mt-1">Please try refreshing the page.</p>
    </div>
  );

  if (hasError) {
    return errorFallback || defaultErrorFallback;
  }

  return (
    <ErrorBoundary 
      fallback={errorFallback || defaultErrorFallback} 
      componentName={componentName}
      onError={(error) => {
        setHasError(true);
        if (onError) onError(error);
      }}
    >
      {isMounted ? children : fallback || defaultFallback}
    </ErrorBoundary>
  );
}
