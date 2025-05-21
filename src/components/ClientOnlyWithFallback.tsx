
"use client";

import { useEffect, useState } from "react";

interface ClientOnlyWithFallbackProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export default function ClientOnlyWithFallback({ children, fallback = null }: ClientOnlyWithFallbackProps) {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return fallback;
  }

  return children;
}
