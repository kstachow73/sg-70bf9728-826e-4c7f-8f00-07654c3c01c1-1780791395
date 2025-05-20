
import { useEffect, useState, ReactNode } from "react";
import ErrorBoundary from "@/components/ErrorBoundary";

interface ClientOnlyWithFallbackProps {
  children: ReactNode;
  fallback?: ReactNode;
  errorFallback?: ReactNode;
  onError?: (error: Error) => void;
  componentName?: string;
}

/**
 * A component that renders its children only on the client-side,
 * with support for fallback UI during loading and error states.
 */
export default function ClientOnlyWithFallback({
  children,
  fallback,
  errorFallback,
  onError,
  componentName
}: ClientOnlyWithFallbackProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    return () => {
      setIsMounted(false);
    };
  }, []);

  // Show fallback while component is mounting
  if (!isMounted) {
    return fallback ? <>{fallback}</> : null;
  }

  // Wrap children in error boundary once mounted
  return (
    <ErrorBoundary 
      fallback={errorFallback} 
      onError={onError}
      componentName={componentName}
    >
      {children}
    </ErrorBoundary>
  );
}
