
import "@/styles/globals.css";
import "@/styles/mindful-greens.css";
import type { AppProps } from "next/app";
import { Inter } from "next/font/google";
import analytics from "@/lib/analytics";
import { useEffect } from "react";

// If loading a variable font, you don't need to specify the font weight
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
  // Initialize analytics on the client side only
  useEffect(() => {
    if (typeof window !== "undefined") {
      analytics.init();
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
