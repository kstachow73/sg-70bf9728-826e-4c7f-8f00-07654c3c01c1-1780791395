
import { useState, useEffect, ReactNode } from "react";

interface HydrationSafeComponentProps {
  children: ReactNode;
  fallback?: ReactNode;
}

/**
 * A component that safely handles hydration by only rendering children on the client
 * This is a more robust version of ClientOnly that handles hydration errors
 */
export default function HydrationSafeComponent({
  children,
  fallback = null
}: HydrationSafeComponentProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Set mounted state after hydration
    setIsMounted(true);
  }, []);

  return isMounted ? <>{children}</> : fallback;
}
