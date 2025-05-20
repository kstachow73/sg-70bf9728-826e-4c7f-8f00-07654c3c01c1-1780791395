
"use client";

import { useState, useEffect, ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";

interface ClientOnlyWithFallbackProps {
  children: ReactNode;
  fallback?: ReactNode;
  skeletonHeight?: string;
  skeletonClassName?: string;
}

/**
 * Enhanced version of ClientOnly that provides a fallback UI while loading
 * and handles errors gracefully
 */
export default function ClientOnlyWithFallback({
  children,
  fallback,
  skeletonHeight = "h-40",
  skeletonClassName = "",
}: ClientOnlyWithFallbackProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Set mounted state after hydration is complete
    setIsMounted(true);
  }, []);

  // Show custom fallback if provided, otherwise show a skeleton
  const defaultFallback = (
    <div className={`w-full ${skeletonHeight} ${skeletonClassName}`}>
      <Skeleton className="w-full h-full rounded-md" />
    </div>
  );

  // Error boundary functionality
  if (hasError) {
    return (
      <div className="p-4 border border-amber-200 rounded-md bg-amber-50 text-amber-800">
        <p>Something went wrong loading this component.</p>
      </div>
    );
  }

  // During SSR and initial client render, return fallback
  // After hydration, return children wrapped in error boundary
  return isMounted ? (
    <ErrorBoundary onError={() => setHasError(true)}>
      {children}
    </ErrorBoundary>
  ) : (
    fallback || defaultFallback
  );
}

// Simple error boundary component
class ErrorBoundary extends React.Component<
  { children: ReactNode; onError: (error: Error) => void },
  { hasError: boolean }
> {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    this.props.onError(error);
  }

  render() {
    if (this.state.hasError) {
      return null; // Parent will handle the error UI
    }
    return this.props.children;
  }
}

// Import React for the ErrorBoundary class component
import React from "react";
