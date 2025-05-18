
import { useState, useEffect } from "react";

const useIsMobile = (maxWidth = 768): boolean => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < maxWidth);
    };

    if (typeof window !== "undefined") {
      checkScreenSize(); // Initial check
      window.addEventListener("resize", checkScreenSize);
      return () => window.removeEventListener("resize", checkScreenSize);
    }
  }, [maxWidth]);

  return isMobile;
};

export { useIsMobile }; // Changed to named export
