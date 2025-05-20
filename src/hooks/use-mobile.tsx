
import { useState, useEffect } from "react";

/**
 * Custom hook for responsive design using media queries
 * 
 * @param query - CSS media query string
 * @returns Boolean indicating if the media query matches
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    if (!isClient) return;
    
    const mediaQuery = window.matchMedia(query);
    setMatches(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    // Add event listener with modern API
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handler);
    } else {
      // Fallback for older browsers
      mediaQuery.addListener(handler);
    }

    return () => {
      // Clean up with modern API
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handler);
      } else {
        // Fallback for older browsers
        mediaQuery.removeListener(handler);
      }
    };
  }, [query, isClient]);

  // Always return false on server to prevent hydration mismatch
  return isClient ? matches : false;
}

/**
 * Custom hook for detecting mobile devices
 * 
 * @returns Boolean indicating if the device is mobile
 */
export function useMobileDetection(): boolean {
  return useMediaQuery("(max-width: 768px)");
}

/**
 * Custom hook for detecting tablet devices
 * 
 * @returns Boolean indicating if the device is a tablet
 */
export function useTabletDetection(): boolean {
  return useMediaQuery("(min-width: 769px) and (max-width: 1024px)");
}

/**
 * Custom hook for detecting device orientation
 * 
 * @returns String indicating the device orientation ('portrait' or 'landscape')
 */
export function useOrientation(): "portrait" | "landscape" {
  const isPortrait = useMediaQuery("(orientation: portrait)");
  return isPortrait ? "portrait" : "landscape";
}

export default {
  useMediaQuery,
  useMobileDetection,
  useTabletDetection,
  useOrientation
};
