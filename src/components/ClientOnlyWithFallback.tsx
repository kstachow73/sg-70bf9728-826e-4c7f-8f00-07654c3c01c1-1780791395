
import React, { useState, useEffect } from "react";

interface ClientOnlyWithFallbackProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  skeletonClassName?: string;
}

/**
 * A component that renders its children only on the client side,
 * with an optional fallback component for server-side rendering.
 * 
 * @param children - The content to render on the client side
 * @param fallback - Optional fallback content for server-side rendering
 * @param skeletonClassName - Optional className for the skeleton fallback
 */
export default function ClientOnlyWithFallback({
  children,
  fallback,
  skeletonClassName = "animate-pulse bg-gray-200 rounded-md h-24 w-full"
}: ClientOnlyWithFallbackProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    if (fallback) {
      return <>{fallback}</>;
    }
    
    return (
      <div 
        className={skeletonClassName}
        aria-hidden="true"
        role="presentation"
      />
    );
  }

  return <>{children}</>;
}
