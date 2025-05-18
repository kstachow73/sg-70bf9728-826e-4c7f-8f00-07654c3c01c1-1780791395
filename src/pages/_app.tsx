
import "@/styles/globals.css";
import "@/styles/mindful-greens.css";
import type { AppProps } from "next/app";
import { Inter } from "next/font/google";
import { useEffect } from "react";
import dynamic from "next/dynamic";

// Dynamically import analytics to prevent SSR issues
const DynamicAnalytics = dynamic(() => import("@/lib/analytics"), {
  ssr: false,
});

// If loading a variable font, you don't need to specify the font weight
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
  // Initialize analytics on the client side only
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Use the dynamically imported analytics
      import("@/lib/analytics").then((module) => {
        const analytics = module.default;
        analytics.init();
      });
    }
  }, []);

  return (
    <>
      <style jsx global>{`
        :root {
          --font-sans: ${inter.style.fontFamily}, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Oxygen, Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;
        }
      `}</style>
      <main className={inter.className}>
        <Component {...pageProps} />
      </main>
    </>
  );
}
