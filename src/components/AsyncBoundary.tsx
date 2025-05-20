
import React, { Suspense } from "react";
import ErrorBoundaryWrapper from "./ErrorBoundaryWrapper";

interface AsyncBoundaryProps {
  children: React.ReactNode;
  errorFallback?: React.ReactNode;
  loadingFallback?: React.ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
  componentName?: string;
}

/**
 * A component that combines ErrorBoundary and Suspense for handling async operations
 * 
 * @param children - The content to render
 * @param errorFallback - Optional custom fallback UI to show when an error occurs
 * @param loadingFallback - Optional custom fallback UI to show while loading
 * @param onError - Optional callback function to handle errors
 * @param componentName - Optional name of the component for better error reporting
 */
export default function AsyncBoundary({
  children,
  errorFallback,
  loadingFallback,
  onError,
  componentName = "Component"
}: AsyncBoundaryProps) {
  return (
    <ErrorBoundaryWrapper
      fallback={errorFallback}
      onError={onError}
      componentName={componentName}
    >
      <Suspense fallback={loadingFallback || <DefaultLoadingFallback />}>
        {children}
      </Suspense>
    </ErrorBoundaryWrapper>
  );
}

function DefaultLoadingFallback() {
  return (
    <div 
      className="p-4 flex items-center justify-center"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="flex items-center space-x-2">
        <div className="h-4 w-4 bg-sage-600 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
        <div className="h-4 w-4 bg-sage-600 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
        <div className="h-4 w-4 bg-sage-600 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
}
