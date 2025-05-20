
"use client";

import { useState, useEffect, ReactNode } from "react";

interface ClientOnlyProps {
  children: ReactNode;
  fallback?: ReactNode;
}

/**
 * Wrapper component to only render children on the client side
 * This prevents hydration errors by not rendering during SSR
 */
export default function ClientOnly({ children, fallback = null }: ClientOnlyProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Set mounted state after hydration is complete
    setIsMounted(true);
  }, []);

  // During SSR and initial client render, return fallback
  // After hydration, return children
  return isMounted ? <>{children}</> : fallback;
}
