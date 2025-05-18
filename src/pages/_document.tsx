
import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        <Main />
        <NextScript />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                // This script runs before hydration to prevent hydration mismatches
                window.__NEXT_HYDRATION_GUARD__ = true;
              })();
            `,
          }}
        />
      </body>
    </Html>
  );
}
