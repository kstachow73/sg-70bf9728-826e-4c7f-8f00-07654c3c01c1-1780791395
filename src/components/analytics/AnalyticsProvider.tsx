
"use client";

import { useEffect } from "react";
import analytics from "@/lib/analytics";

interface AnalyticsProviderProps {
  children: React.ReactNode;
}

export default function AnalyticsProvider({ children }: AnalyticsProviderProps) {
  useEffect(() => {
    // Initialize analytics on mount
    const { Analytics } = analytics;
    const analyticsComponent = Analytics();
    
    return () => {
      // Cleanup if needed
    };
  }, []);

  return <>{children}</>;
}
