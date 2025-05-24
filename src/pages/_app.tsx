
import type { AppProps } from "next/app";
import "@/styles/globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ErrorBoundaryWithReporting } from "@/components/monitoring/ErrorBoundaryWithReporting";
import DevelopmentMonitor from "@/components/monitoring/DevelopmentMonitor";
import { useEffect } from "react";

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.log('🛡️ SOFTGEN MONITORING SYSTEM ACTIVE');
      console.log('✅ SSR Safety Guard: Enabled');
      console.log('✅ Error Boundary: Active');
      console.log('✅ Development Monitor: Running');
    }
  }, []);

  return (
    <ErrorBoundaryWithReporting
      onError={(error, errorInfo) => {
        console.error('🚨 APPLICATION ERROR CAUGHT:', {
          error: error.message,
          componentStack: errorInfo.componentStack,
          timestamp: new Date().toISOString()
        });
      }}
    >
      <Component {...pageProps} />
      <Toaster />
      
      {/* Development-only monitoring tools */}
      {process.env.NODE_ENV === 'development' && (
        <DevelopmentMonitor />
      )}
    </ErrorBoundaryWithReporting>
  );
}
