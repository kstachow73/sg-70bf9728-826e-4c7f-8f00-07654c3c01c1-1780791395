
import { useState, useEffect } from "react";

export function useIsMobile(maxWidth = 768): boolean {
  // Default to false for server-side rendering
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Only run on client side
    if (typeof window === "undefined") return;
    
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < maxWidth);
    };

    // Initial check
    checkScreenSize();
    
    // Add event listener
    window.addEventListener("resize", checkScreenSize);
    
    // Cleanup
    return () => window.removeEventListener("resize", checkScreenSize);
  }, [maxWidth]);

  return isMobile;
}
