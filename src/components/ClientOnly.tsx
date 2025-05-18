
import { useEffect, useState } from "react";

interface ClientOnlyProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/**
 * ClientOnly component to prevent hydration errors by only rendering children on the client side.
 * This is useful for components that use browser-specific APIs or have different rendering between server and client.
 * 
 * @param children The content to render only on the client side
 * @param fallback Optional content to show during server-side rendering
 */
export default function ClientOnly({ children, fallback = null }: ClientOnlyProps) {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  // During SSR and initial client render, return fallback
  if (!hasMounted) {
    return <>{fallback}</>;
  }

  // After client-side hydration is complete, render children
  return <>{children}</>;
}
