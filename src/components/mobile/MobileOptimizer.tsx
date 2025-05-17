
    
import { useEffect } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

interface MobileOptimizerProps {
  children: React.ReactNode;
}

export default function MobileOptimizer({ children }: MobileOptimizerProps) {
  const isMobile = useIsMobile();
  
  useEffect(() => {
    if (isMobile) {
      const viewportMeta = document.querySelector("meta[name=\"viewport\"]");
      if (viewportMeta) {
        viewportMeta.setAttribute(
          "content",
          "width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes"
        );
      }
      
      document.documentElement.classList.add("touch-device");
      
      const lazyImages = document.querySelectorAll("img[loading=\"lazy\"]");
      lazyImages.forEach((img) => {
        if (img instanceof HTMLImageElement) {
          const src = img.dataset.src;
          if (src) {
            const mobileSrc = img.dataset.mobileSrc;
            img.src = mobileSrc || src;
          }
        }
      });
    }
    
    return () => {
      document.documentElement.classList.remove("touch-device");
    };
  }, [isMobile]);
  
  return <>{children}</>;
}
  