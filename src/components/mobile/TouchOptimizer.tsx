
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";

interface TouchOptimizerProps {
  children: React.ReactNode;
  enableSwipeNavigation?: boolean;
  enableHapticFeedback?: boolean;
  minTouchTargetSize?: number;
}

/**
 * TouchOptimizer enhances the mobile experience by optimizing touch interactions
 * - Increases touch target sizes
 * - Enables swipe navigation between pages
 * - Provides haptic feedback when supported
 * - Improves touch response times
 */
export default function TouchOptimizer({
  children,
  enableSwipeNavigation = true,
  enableHapticFeedback = true,
  minTouchTargetSize = 44
}: TouchOptimizerProps) {
  const router = useRouter();
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchStartY, setTouchStartY] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => {
      const userAgent = 
        typeof window !== "undefined" ? window.navigator.userAgent : "";
      const mobile = Boolean(
        userAgent.match(
          /Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i
        )
      );
      setIsMobile(mobile);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Apply touch optimizations only on mobile devices
  useEffect(() => {
    if (!isMobile) return;

    // Apply CSS optimizations for touch targets
    const style = document.createElement("style");
    style.innerHTML = `
      button, 
      [role="button"],
      a,
      input[type="checkbox"],
      input[type="radio"],
      select,
      .touch-target {
        min-height: ${minTouchTargetSize}px !important;
        min-width: ${minTouchTargetSize}px !important;
      }
      
      input,
      select,
      textarea {
        font-size: 16px !important; /* Prevents iOS zoom on focus */
      }
      
      /* Add touch-friendly padding to small elements */
      .touch-padding {
        padding: 8px !important;
      }
      
      /* Improve touch feedback */
      a:active, button:active, [role="button"]:active {
        opacity: 0.7;
        transform: scale(0.98);
      }
      
      /* Remove hover states on touch devices */
      @media (hover: none) {
        a:hover, button:hover, [role="button"]:hover {
          opacity: 1;
          transform: none;
        }
      }
      
      /* Optimize scrolling */
      * {
        -webkit-overflow-scrolling: touch;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, [isMobile, minTouchTargetSize]);

  // Handle swipe navigation
  useEffect(() => {
    if (!isMobile || !enableSwipeNavigation) return;

    const handleTouchStart = (e: TouchEvent) => {
      setTouchStartX(e.touches[0].clientX);
      setTouchStartY(e.touches[0].clientY);
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (touchStartX === null || touchStartY === null) return;

      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      
      const diffX = touchStartX - touchEndX;
      const diffY = touchStartY - touchEndY;

      // Only trigger navigation if horizontal swipe is more significant than vertical
      if (Math.abs(diffX) > Math.abs(diffY) * 2 && Math.abs(diffX) > 100) {
        // Check if the target is a scrollable element
        const target = e.target as HTMLElement;
        let isScrollable = false;
        let element: HTMLElement | null = target;
        
        while (element && !isScrollable) {
          const style = window.getComputedStyle(element);
          if (
            style.overflowX === "auto" || 
            style.overflowX === "scroll" || 
            style.overflowY === "auto" || 
            style.overflowY === "scroll"
          ) {
            isScrollable = true;
          }
          element = element.parentElement;
        }

        // Don't navigate if we're in a scrollable element
        if (isScrollable) return;

        // Navigate based on swipe direction
        if (diffX > 0) {
          // Swipe left - go forward
          router.push(router.asPath);
          if (enableHapticFeedback) triggerHapticFeedback("medium");
        } else {
          // Swipe right - go back
          router.back();
          if (enableHapticFeedback) triggerHapticFeedback("medium");
        }
      }

      setTouchStartX(null);
      setTouchStartY(null);
    };

    document.addEventListener("touchstart", handleTouchStart, { passive: true });
    document.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isMobile, enableSwipeNavigation, enableHapticFeedback, touchStartX, touchStartY, router]);

  // Haptic feedback function
  const triggerHapticFeedback = (intensity: "light" | "medium" | "heavy") => {
    if (!enableHapticFeedback) return;
    
    if (typeof window !== "undefined" && "navigator" in window) {
      if ("vibrate" in navigator) {
        switch (intensity) {
          case "light":
            navigator.vibrate(10);
            break;
          case "medium":
            navigator.vibrate(15);
            break;
          case "heavy":
            navigator.vibrate([10, 30, 20]);
            break;
        }
      }
    }
  };

  // Expose haptic feedback to window for use in other components
  useEffect(() => {
    if (typeof window !== "undefined" && isMobile && enableHapticFeedback) {
      (window as any).triggerHapticFeedback = triggerHapticFeedback;
    }
    
    return () => {
      if (typeof window !== "undefined") {
        delete (window as any).triggerHapticFeedback;
      }
    };
  }, [isMobile, enableHapticFeedback]);

  return <>{children}</>;
}
