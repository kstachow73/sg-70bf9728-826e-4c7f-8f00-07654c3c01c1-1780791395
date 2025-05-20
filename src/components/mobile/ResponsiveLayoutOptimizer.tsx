
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";

interface ResponsiveLayoutOptimizerProps {
  children: React.ReactNode;
  breakpoints?: {
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
}

/**
 * ResponsiveLayoutOptimizer enhances the responsive behavior of the site
 * - Handles orientation changes
 * - Optimizes viewport settings
 * - Provides responsive context to child components
 * - Improves content reflow for different screen sizes
 */
export default function ResponsiveLayoutOptimizer({
  children,
  breakpoints = {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
  },
}: ResponsiveLayoutOptimizerProps) {
  const [orientation, setOrientation] = useState<"portrait" | "landscape">("portrait");
  const [screenSize, setScreenSize] = useState<"xs" | "sm" | "md" | "lg" | "xl">("md");
  const [viewportHeight, setViewportHeight] = useState<number>(0);
  const router = useRouter();

  // Handle viewport and orientation changes
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Fix viewport height issues on mobile (100vh problem)
    const updateViewportHeight = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty("--vh", `${vh}px`);
      setViewportHeight(window.innerHeight);
    };

    // Update orientation state
    const updateOrientation = () => {
      const isPortrait = window.innerHeight > window.innerWidth;
      setOrientation(isPortrait ? "portrait" : "landscape");
    };

    // Update screen size category
    const updateScreenSize = () => {
      const width = window.innerWidth;
      if (width < breakpoints.sm!) {
        setScreenSize("xs");
      } else if (width < breakpoints.md!) {
        setScreenSize("sm");
      } else if (width < breakpoints.lg!) {
        setScreenSize("md");
      } else if (width < breakpoints.xl!) {
        setScreenSize("lg");
      } else {
        setScreenSize("xl");
      }
    };

    // Apply optimized viewport settings
    const optimizeViewport = () => {
      // Add viewport meta tag if it doesn't exist
      if (!document.querySelector('meta[name="viewport"]')) {
        const meta = document.createElement("meta");
        meta.name = "viewport";
        meta.content = "width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover";
        document.head.appendChild(meta);
      }

      // Update existing viewport meta tag
      const viewportMeta = document.querySelector('meta[name="viewport"]');
      if (viewportMeta) {
        viewportMeta.setAttribute(
          "content",
          "width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover"
        );
      }
    };

    // Apply CSS optimizations for responsive layout
    const applyResponsiveOptimizations = () => {
      const style = document.createElement("style");
      style.innerHTML = `
        /* Use real viewport height */
        .vh-fix {
          height: calc(var(--vh, 1vh) * 100);
        }
        
        /* Optimize for orientation */
        @media (orientation: landscape) {
          .landscape-optimize {
            flex-direction: row !important;
          }
          .landscape-hide {
            display: none !important;
          }
        }
        
        @media (orientation: portrait) {
          .portrait-optimize {
            flex-direction: column !important;
          }
          .portrait-hide {
            display: none !important;
          }
        }
        
        /* Prevent content shift on orientation change */
        .orientation-stable {
          transition: none !important;
        }
        
        /* Improve text readability on small screens */
        @media (max-width: ${breakpoints.sm}px) {
          body {
            font-size: 16px !important;
          }
          h1 {
            font-size: 1.75rem !important;
          }
          h2 {
            font-size: 1.5rem !important;
          }
          h3 {
            font-size: 1.25rem !important;
          }
        }
        
        /* Fix iOS input zoom */
        @media screen and (max-width: ${breakpoints.md}px) {
          input, select, textarea {
            font-size: 16px !important;
          }
        }
        
        /* Safe area insets for notched devices */
        .safe-area-inset {
          padding-left: env(safe-area-inset-left);
          padding-right: env(safe-area-inset-right);
          padding-top: env(safe-area-inset-top);
          padding-bottom: env(safe-area-inset-bottom);
        }
        
        /* Bottom navigation safe area */
        .safe-bottom {
          padding-bottom: calc(env(safe-area-inset-bottom) + 1rem);
        }
      `;
      document.head.appendChild(style);

      return () => {
        document.head.removeChild(style);
      };
    };

    // Initialize
    optimizeViewport();
    updateViewportHeight();
    updateOrientation();
    updateScreenSize();
    const cleanup = applyResponsiveOptimizations();

    // Set up event listeners
    window.addEventListener("resize", updateViewportHeight);
    window.addEventListener("resize", updateOrientation);
    window.addEventListener("resize", updateScreenSize);
    window.addEventListener("orientationchange", updateViewportHeight);
    window.addEventListener("orientationchange", updateOrientation);
    window.addEventListener("orientationchange", updateScreenSize);

    // Expose responsive context to window for use in other components
    (window as any).responsiveContext = {
      orientation,
      screenSize,
      viewportHeight,
      breakpoints,
    };

    return () => {
      window.removeEventListener("resize", updateViewportHeight);
      window.removeEventListener("resize", updateOrientation);
      window.removeEventListener("resize", updateScreenSize);
      window.removeEventListener("orientationchange", updateViewportHeight);
      window.removeEventListener("orientationchange", updateOrientation);
      window.removeEventListener("orientationchange", updateScreenSize);
      cleanup();
      delete (window as any).responsiveContext;
    };
  }, [breakpoints]);

  // Create context value
  const contextValue = {
    orientation,
    screenSize,
    viewportHeight,
    breakpoints,
  };

  return (
    <div className="responsive-layout-optimizer" data-orientation={orientation} data-screen-size={screenSize}>
      {children}
    </div>
  );
}
