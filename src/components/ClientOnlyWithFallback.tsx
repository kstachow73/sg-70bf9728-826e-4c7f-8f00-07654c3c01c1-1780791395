
"use client";

import { useState, useEffect, ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorBoundary } from "@/components/ErrorBoundary";

interface ClientOnlyWithFallbackProps {
  children: ReactNode;
  fallback?: ReactNode;
  skeletonHeight?: string;
  skeletonClassName?: string;
  errorFallback?: ReactNode;
}

export default function ClientOnlyWithFallback({
  children,
  fallback,
  skeletonHeight = "h-40",
  skeletonClassName = "",
  errorFallback
}: ClientOnlyWithFallbackProps) {
  const [isClient, setIsClient] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const defaultFallback = (
    <div className={`w-full ${skeletonHeight} ${skeletonClassName}`}>
      <Skeleton className="w-full h-full rounded-md" />
    </div>
  );

  const defaultErrorFallback = (
    <div className="p-4 text-center text-red-600">
      Something went wrong loading this component.
    </div>
  );

  if (hasError) {
    return errorFallback || defaultErrorFallback;
  }

  return (
    <ErrorBoundary onError={() => setHasError(true)}>
      {isClient ? children : fallback || defaultFallback}
    </ErrorBoundary>
  );
}
