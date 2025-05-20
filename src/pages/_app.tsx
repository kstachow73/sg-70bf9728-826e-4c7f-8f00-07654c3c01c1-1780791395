
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Dynamically import analytics to prevent hydration errors
const AnalyticsProvider = dynamic(
  () => import("@/components/analytics/AnalyticsProvider"),
  { ssr: false }
);

export default function App({ Component, pageProps }: AppProps) {
  // Hydration safety: Only render once on the client
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    // This effect runs only on the client after hydration
    setIsHydrated(true);
  }, []);

  return (
    <>
      {/* Only render analytics after hydration */}
      {isHydrated && <AnalyticsProvider />}
      <Component {...pageProps} />
    </>
  );
}
