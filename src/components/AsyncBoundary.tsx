
"use client";

import React, { Suspense } from "react";
import { ErrorBoundaryWrapper } from "./ErrorBoundaryWrapper";

interface AsyncBoundaryProps {
  children: React.ReactNode;
  errorFallback?: React.ComponentType<{ error: Error; reset: () => void }>;
  loadingFallback?: React.ReactNode;
}

/**
 * AsyncBoundary combines ErrorBoundary and Suspense to handle both error and loading states
 * for asynchronous components.
 */
export function AsyncBoundary({
  children,
  errorFallback,
  loadingFallback = <div className="p-4 text-center">Loading...</div>
}: AsyncBoundaryProps) {
  return (
    <ErrorBoundaryWrapper fallback={errorFallback}>
      <Suspense fallback={loadingFallback}>{children}</Suspense>
    </ErrorBoundaryWrapper>
  );
}

/**
 * Higher-order component that wraps a component with AsyncBoundary
 */
export function withAsyncBoundary<P extends object>(
  Component: React.ComponentType<P>,
  options?: {
    errorFallback?: React.ComponentType<{ error: Error; reset: () => void }>;
    loadingFallback?: React.ReactNode;
  }
) {
  return function WithAsyncBoundary(props: P) {
    return (
      <AsyncBoundary
        errorFallback={options?.errorFallback}
        loadingFallback={options?.loadingFallback}
      >
        <Component {...props} />
      </AsyncBoundary>
    );
  };
}
