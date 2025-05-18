
import "@/styles/globals.css";
import "@/styles/mindful-greens.css";
import type { AppProps } from "next/app";
import { Inter } from "next/font/google";
import analytics from "@/lib/analytics";

// If loading a variable font, you don't need to specify the font weight
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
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
      {analytics && typeof window !== "undefined" && analytics.init()}
    </>
  );
}
