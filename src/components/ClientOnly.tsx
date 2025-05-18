
import { useEffect, useState, ReactNode } from "react";

interface ClientOnlyProps {
  children: ReactNode;
  fallback?: ReactNode;
}

/**
 * ClientOnly component ensures content only renders on the client side
 * to prevent hydration errors with browser-specific APIs.
 * 
 * @param children Content to render only on client-side
 * @param fallback Optional content to show during server-side rendering
 */
export default function ClientOnly({ children, fallback }: ClientOnlyProps) {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    // Set mounted state after component mounts on client
    setHasMounted(true);
  }, []);

  // Only render children on client-side
  if (!hasMounted) {
    // Return fallback or null during SSR and first client render
    return fallback ? <>{fallback}</> : null;
  }

  // Return children after component has mounted on client
  return <>{children}</>;
}
