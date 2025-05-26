
// START: scroll-based-parallax-layers
import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "framer-motion";

interface ParallaxLayer {
  id: string;
  content: React.ReactNode;
  speed: number;
  zIndex?: number;
  className?: string;
}

interface ScrollParallaxProps {
  layers: ParallaxLayer[];
  height?: string;
  className?: string;
}

// Individual layer component to properly scope React hooks
const ParallaxLayerComponent = ({
  layer,
  elementTop,
  clientHeight,
  scrollY
}: {
  layer: ParallaxLayer;
  elementTop: number;
  clientHeight: number;
  scrollY: any;
}) => {
  // Calculate the y position based on scroll
  const calculateY = () => {
    const scrollPosition = scrollY.get();
    const fromY = -clientHeight * layer.speed;
    const toY = clientHeight * layer.speed;
    
    // Map the scroll position to the y position
    const inputRange = [elementTop - clientHeight, elementTop + clientHeight];
    const outputRange = [fromY, toY];
    
    // Simple linear interpolation
    const progress = (scrollPosition - inputRange[0]) / (inputRange[1] - inputRange[0]);
    const clampedProgress = Math.min(Math.max(progress, 0), 1);
    const y = fromY + (toY - fromY) * clampedProgress;
    
    return y;
  };

  return (
    <motion.div
      key={layer.id}
      style={{ 
        y: scrollY.get() !== null ? calculateY() : 0,
        zIndex: layer.zIndex || 1,
        position: "absolute",
        inset: 0
      }}
      className={layer.className || ''}
    >
      {layer.content}
    </motion.div>
  );
};

export default function ScrollParallax({ 
  layers, 
  height = "100vh",
  className = "" 
}: ScrollParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [elementTop, setElementTop] = useState(0);
  const [clientHeight, setClientHeight] = useState(0);
  const { scrollY } = useScroll();

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const onResize = () => {
      setElementTop(element.offsetTop);
      setClientHeight(window.innerHeight);
    };

    onResize();
    window.addEventListener("resize", onResize);
    
    // Set up scroll event listener to force re-render on scroll
    const handleScroll = () => {
      // This forces a re-render when scrolling
      containerRef.current?.setAttribute('data-scroll', window.scrollY.toString());
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={{ height }}
    >
      {layers.map((layer) => (
        <ParallaxLayerComponent
          key={layer.id}
          layer={layer}
          elementTop={elementTop}
          clientHeight={clientHeight}
          scrollY={scrollY}
        />
      ))}
    </div>
  );
}

// Example usage component
export function ParallaxHeroSection() {
  const layers: ParallaxLayer[] = [
    {
      id: "background",
      speed: 0.5,
      zIndex: 1,
      content: (
        <div className="w-full h-full bg-gradient-to-br from-sage-100 via-sage-50 to-white">
          <div className="absolute inset-0 bg-[url('/patterns/dots.svg')] opacity-30" />
        </div>
      )
    },
    {
      id: "midground",
      speed: 0.3,
      zIndex: 2,
      content: (
        <div className="flex items-center justify-center h-full">
          <div className="text-center space-y-6 px-4">
            <div className="w-32 h-32 mx-auto bg-sage-200 rounded-full opacity-20 animate-pulse" />
            <div className="w-48 h-48 mx-auto bg-sage-300 rounded-full opacity-10 animate-pulse delay-1000" />
          </div>
        </div>
      )
    },
    {
      id: "foreground",
      speed: 0.1,
      zIndex: 3,
      content: (
        <div className="flex items-center justify-center h-full">
          <div className="text-center space-y-6 px-4 max-w-4xl">
            <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-5xl md:text-7xl font-bold text-sage-800"
            >
              Mental Health
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="text-xl md:text-2xl text-sage-600"
            >
              Professional support for your healing journey
            </motion.p>
          </div>
        </div>
      )
    },
    {
      id: "floating-elements",
      speed: -0.2,
      zIndex: 4,
      content: (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                opacity: 0,
                x: typeof window !== "undefined" ? Math.random() * window.innerWidth : 0,
                y: typeof window !== "undefined" ? Math.random() * window.innerHeight : 0
              }}
              animate={{ 
                opacity: [0, 0.6, 0],
                y: typeof window !== "undefined" ? [window.innerHeight, -100] : [0, -100],
                x: typeof window !== "undefined" ? [
                  Math.random() * window.innerWidth,
                  Math.random() * window.innerWidth
                ] : [0, 0]
              }}
              transition={{
                duration: 8 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "linear"
              }}
              className="absolute w-1 h-1 bg-sage-400 rounded-full"
            />
          ))}
        </div>
      )
    }
  ];

  return <ScrollParallax layers={layers} height="100vh" className="relative" />;
}
// END: scroll-based-parallax-layers
