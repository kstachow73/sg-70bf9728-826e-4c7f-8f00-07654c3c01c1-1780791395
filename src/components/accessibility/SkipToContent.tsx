
import React from "react";

/**
 * Skip to content link that becomes visible when focused
 * Allows keyboard users to bypass navigation and go directly to main content
 */
export default function SkipToContent() {
  return (
    <a 
      href="#main-content" 
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-white focus:text-sage-700 focus:shadow-md focus:rounded-md"
    >
      Skip to main content
    </a>
  );
}
