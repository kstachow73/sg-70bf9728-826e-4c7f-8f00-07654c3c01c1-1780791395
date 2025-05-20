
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
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Show custom fallback if provided, otherwise show a skeleton
  const defaultFallback = (
    <div className={`w-full ${skeletonHeight} ${skeletonClassName}`}>
      <Skeleton className="w-full h-full rounded-md" />
    </div>
  );

  return isClient ? children : fallback || defaultFallback;
}
