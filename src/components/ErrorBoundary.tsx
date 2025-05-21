
"use client";

import React from "react";
import { Button } from "@/components/ui/button";

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: Error; reset: () => void }>;
}

interface ErrorBoundaryState {
  error: Error | null;
}

// Define the error tracking service interface for TypeScript
declare global {
  interface Window {
    errorTrackingService?: {
      captureException: (error: Error, context?: any) => void;
    };
  }
}

const DefaultErrorFallback = ({ error, reset }: { error: Error; reset: () => void }) => (
  <div className="flex flex-col items-center justify-center min-h-[200px] p-4 bg-sage-50 rounded-lg">
    <h2 className="text-xl font-semibold text-sage-900 mb-2">Something went wrong</h2>
    <p className="text-sage-700 mb-4">{error.message}</p>
    <Button
      onClick={reset}
      className="bg-sage-600 hover:bg-sage-700 text-white"
    >
      Try again
    </Button>
  </div>
);

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Only access window in client-side context
    if (typeof window !== "undefined" && window.errorTrackingService) {
      window.errorTrackingService.captureException(error, { extra: errorInfo });
    }
  }

  render() {
    const { error } = this.state;
    const { children, fallback: FallbackComponent = DefaultErrorFallback } = this.props;

    if (error) {
      return (
        <FallbackComponent
          error={error}
          reset={() => this.setState({ error: null })}
        />
      );
    }

    return children;
  }
}
