
"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  componentName?: string;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // You can log the error to an error reporting service here
    console.error(`Error in ${this.props.componentName || "component"}:`, error, errorInfo);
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
        <Card className="border-amber-200 bg-amber-50/50 my-4">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center p-4">
              <AlertTriangle className="h-10 w-10 text-amber-600 mb-4" />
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
          <CardFooter className="flex justify-center border-t border-amber-100 pt-4">
            <Button 
              onClick={this.handleRetry}
              variant="outline"
              className="flex items-center gap-2"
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
