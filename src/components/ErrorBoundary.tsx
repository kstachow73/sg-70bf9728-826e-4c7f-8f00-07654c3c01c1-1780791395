
"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  componentName?: string;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error?: Error;
}

/**
 * Error boundary component to catch and handle React errors gracefully
 * Provides fallback UI when errors occur in child components
 */
export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // Log the error to console
    console.error(`Error in ${this.props.componentName || "component"}:`, error, errorInfo);
    
    // Call the onError callback if provided
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  handleRetry = (): void => {
    this.setState({ hasError: false, error: undefined });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      // Custom fallback UI
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default fallback UI
      return (
        <Card className="border-sage-200 bg-sage-50/50 my-4">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center p-4">
              <AlertTriangle className="h-10 w-10 text-sage-600 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {this.props.componentName 
                  ? `Error loading ${this.props.componentName}`
                  : "Something went wrong"}
              </h3>
              <p className="text-gray-600 mb-4">
                We're having trouble displaying this content. Please try again.
              </p>
              {this.state.error && process.env.NODE_ENV === "development" && (
                <pre className="bg-gray-100 p-4 rounded text-xs text-left w-full overflow-auto max-h-32 mb-4">
                  {this.state.error.toString()}
                </pre>
              )}
            </div>
          </CardContent>
          <CardFooter className="flex justify-center border-t border-sage-100 pt-4">
            <Button 
              onClick={this.handleRetry}
              variant="outline"
              className="flex items-center gap-2 bg-white hover:bg-sage-50"
            >
              <RefreshCw className="h-4 w-4" />
              Try Again
            </Button>
          </CardFooter>
        </Card>
      );
    }

    return this.props.children;
  }
}
