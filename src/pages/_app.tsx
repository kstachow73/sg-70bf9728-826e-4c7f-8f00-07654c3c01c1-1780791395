
import "@/styles/globals.css";
import "@/styles/mindful-greens.css"; // Import the Mindful Greens CSS
import type { AppProps } from "next/app";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { Toaster } from "@/components/ui/toaster";
import AccessibilityProvider from "@/components/accessibility/AccessibilityProvider";
import AccessibilityMenu from "@/components/accessibility/AccessibilityMenu";
import MobileOptimizer from "@/components/mobile/MobileOptimizer";
import analytics from "@/lib/analytics";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  useEffect(() => {
    // Initialize analytics
    analytics.init("G-XXXXXXXXXX"); // Replace with your actual Google Analytics ID

    // Track page views
    const handleRouteChange = (url: string) => {
      analytics.pageView({
        path: url,
        title: document.title,
      });
    };

    router.events.on("routeChangeComplete", handleRouteChange);
    
    // Track initial page load
    handleRouteChange(router.asPath);

    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router]);

  return (
    <AccessibilityProvider>
      <MobileOptimizer>
        <Component {...pageProps} />
        <Toaster />
        <AccessibilityMenu />
      </MobileOptimizer>
    </AccessibilityProvider>
  );
}
