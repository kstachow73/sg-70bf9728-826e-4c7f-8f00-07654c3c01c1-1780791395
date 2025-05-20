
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
    setIsMounted(true);
  }, []);

  // Using isMounted instead of isClient for clarity
  if (!isMounted) {
    return fallback;
  }

  return <>{children}</>;
}
