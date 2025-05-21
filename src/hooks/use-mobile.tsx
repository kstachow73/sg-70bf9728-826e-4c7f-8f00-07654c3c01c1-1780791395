
import { useState, useEffect } from "react";

/**
 * Custom hook to detect mobile devices and screen sizes
 * @returns Object with mobile detection utilities
 */
export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isLandscape, setIsLandscape] = useState(false);
  const [screenWidth, setScreenWidth] = useState(0);
  const [screenHeight, setScreenHeight] = useState(0);

  useEffect(() => {
    // Only run on client side
    if (typeof window === "undefined") return;

    // Initial check
    checkDevice();

    // Add resize listener
    window.addEventListener("resize", checkDevice);
    window.addEventListener("orientationchange", checkDevice);

    // Cleanup
    return () => {
      window.removeEventListener("resize", checkDevice);
      window.removeEventListener("orientationchange", checkDevice);
    };
  }, []);

  const checkDevice = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    setScreenWidth(width);
    setScreenHeight(height);
    setIsMobile(width < 768);
    setIsTablet(width >= 768 && width < 1024);
    setIsLandscape(width > height);
  };

  const isTouchDevice = () => {
    if (typeof window === "undefined") return false;
    return 'ontouchstart' in window || 
      navigator.maxTouchPoints > 0 || 
      (navigator as any).msMaxTouchPoints > 0;
  };

  return {
    isMobile,
    isTablet,
    isDesktop: !isMobile && !isTablet,
    isLandscape,
    isPortrait: !isLandscape,
    isTouchDevice: isTouchDevice(),
    screenWidth,
    screenHeight,
  };
}

// Default export for backward compatibility
const mobileUtils = {
  useIsMobile
};

export default mobileUtils;
