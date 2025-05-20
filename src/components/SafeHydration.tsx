
import { useState, useEffect, ReactNode } from "react";

interface SafeHydrationProps {
  children: ReactNode;
  fallback?: ReactNode;
}

/**
 * A component that ensures safe hydration by only rendering on the client
 * and providing a consistent server/client experience
 */
export default function SafeHydration({ children, fallback = null }: SafeHydrationProps) {
  // This state will only be used on the client
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Mark as mounted after hydration is complete
    setIsMounted(true);
  }, []);

  // Use a key to force React to treat server and client renders as different trees
  // This prevents hydration warnings by telling React not to attempt to hydrate this component
  return (
    <>
      {!isMounted && fallback}
      {isMounted && <div key="client-only">{children}</div>}
    </>
  );
}
