
import React from "react";
import ErrorBoundary from "./ErrorBoundary";

interface ErrorBoundaryWrapperProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
  componentName?: string;
}

/**
 * A wrapper component that provides error boundary functionality with improved error reporting
 * 
 * @param children - The content to render
 * @param fallback - Optional custom fallback UI to show when an error occurs
 * @param onError - Optional callback function to handle errors
 * @param componentName - Optional name of the component for better error reporting
 */
export default function ErrorBoundaryWrapper({
  children,
  fallback,
  onError,
  componentName = "Component"
}: ErrorBoundaryWrapperProps) {
  const handleError = (error: Error, errorInfo: React.ErrorInfo) => {
    // Log the error to the console
    console.error(`Error in ${componentName}:`, error);
    console.error("Component stack:", errorInfo.componentStack);
    
    // Send the error to an error tracking service if available
    if (typeof window !== "undefined" && (window as any).errorTrackingService) {
      (window as any).errorTrackingService.captureError(error, {
        componentName,
        componentStack: errorInfo.componentStack,
        timestamp: new Date().toISOString()
      });
    }
    
    // Call the custom error handler if provided
    if (onError) {
      onError(error, errorInfo);
    }
  };
  
  return (
    <ErrorBoundary 
      fallback={fallback || <DefaultErrorFallback componentName={componentName} />}
      onError={handleError}
    >
      {children}
    </ErrorBoundary>
  );
}

function DefaultErrorFallback({ componentName }: { componentName: string }) {
  return (
    <div 
      className="p-4 border border-red-300 bg-red-50 rounded-md text-red-800"
      role="alert"
      aria-live="assertive"
    >
      <h3 className="text-lg font-medium mb-2">Something went wrong</h3>
      <p className="mb-2">
        There was an error loading the {componentName.toLowerCase()}.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-800 rounded-md transition-colors"
      >
        Reload page
      </button>
    </div>
  );
}
