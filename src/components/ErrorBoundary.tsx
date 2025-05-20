
import React, { Component, ErrorInfo, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  componentName?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

/**
 * Error boundary component to catch JavaScript errors anywhere in the child component tree,
 * log those errors, and display a fallback UI instead of the component tree that crashed.
 */
export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { 
      hasError: false, 
      error: null,
      errorInfo: null
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    // Update state so the next render will show the fallback UI
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // Update state with error details
    this.setState({ errorInfo });
    
    // Log the error to an error reporting service
    console.error(`ErrorBoundary caught an error in ${this.props.componentName || "a component"}:`, error, errorInfo);
    
    // Call the onError callback if provided
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  reset = (): void => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      // Render custom fallback UI if provided, otherwise render default fallback
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="flex flex-col items-center justify-center p-8 rounded-lg border border-sage-200 bg-white shadow-sm">
          <AlertTriangle className="h-12 w-12 text-sage-600 mb-4" aria-hidden="true" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Something went wrong</h2>
          <p className="text-gray-600 mb-4 text-center max-w-md">
            {this.props.componentName 
              ? `There was an error loading the ${this.props.componentName} component.` 
              : this.state.error?.message || "An unexpected error occurred"}
          </p>
          
          {/* Show error details in development environment */}
          {process.env.NODE_ENV === 'development' && this.state.error && (
            <div className="mb-4 w-full max-w-md">
              <details className="text-sm text-gray-700 bg-gray-50 p-3 rounded border border-gray-200">
                <summary className="font-medium cursor-pointer">Error Details</summary>
                <pre className="mt-2 whitespace-pre-wrap overflow-auto max-h-[200px] text-xs">
                  {this.state.error.toString()}
                  {this.state.errorInfo?.componentStack}
                </pre>
              </details>
            </div>
          )}
          
          <Button 
            onClick={this.reset}
            className="bg-sage-600 hover:bg-sage-700 text-white"
            aria-label="Try to recover from error"
          >
            Try Again
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
