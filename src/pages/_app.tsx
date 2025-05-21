
import "@/styles/globals.css";
import "@/styles/unified-theme.css";
import type { AppProps } from "next/app";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import dynamic from "next/dynamic";

// Dynamically import Analytics to avoid SSR issues
const Analytics = dynamic(() => import("@/lib/analytics").then(mod => mod.Analytics), {
  ssr: false
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ErrorBoundary>
      <Analytics />
      <Component {...pageProps} />
    </ErrorBoundary>
  );
}
