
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
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return fallback ? <>{fallback}</> : null;
  }

  return <>{children}</>;
}
