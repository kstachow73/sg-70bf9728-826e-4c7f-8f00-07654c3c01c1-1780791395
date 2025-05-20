
import React, { useState, useRef, useEffect } from "react";

interface SwipeableContainerProps {
  children: React.ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  threshold?: number;
  className?: string;
  disableScroll?: boolean;
}

/**
 * SwipeableContainer provides swipe gesture functionality for mobile interfaces
 * - Detects swipe direction (left, right, up, down)
 * - Triggers callbacks based on swipe direction
 * - Configurable threshold for swipe detection
 * - Option to disable scroll during swipe
 */
export default function SwipeableContainer({
  children,
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
  threshold = 50,
  className = "",
  disableScroll = false,
}: SwipeableContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);
  const [touchEnd, setTouchEnd] = useState<{ x: number; y: number } | null>(null);
  const [isSwiping, setIsSwiping] = useState(false);

  // Handle touch start
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    });
    setTouchEnd(null);
    setIsSwiping(true);
  };

  // Handle touch move
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStart) return;
    
    setTouchEnd({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    });

    // Prevent scrolling if disableScroll is true
    if (disableScroll) {
      e.preventDefault();
    }
  };

  // Handle touch end
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distanceX = touchStart.x - touchEnd.x;
    const distanceY = touchStart.y - touchEnd.y;
    const isHorizontalSwipe = Math.abs(distanceX) > Math.abs(distanceY);
    
    // Determine swipe direction based on distance and threshold
    if (isHorizontalSwipe) {
      if (distanceX > threshold && onSwipeLeft) {
        onSwipeLeft();
        triggerHapticFeedback();
      } else if (distanceX < -threshold && onSwipeRight) {
        onSwipeRight();
        triggerHapticFeedback();
      }
    } else {
      if (distanceY > threshold && onSwipeUp) {
        onSwipeUp();
        triggerHapticFeedback();
      } else if (distanceY < -threshold && onSwipeDown) {
        onSwipeDown();
        triggerHapticFeedback();
      }
    }
    
    setIsSwiping(false);
    setTouchStart(null);
    setTouchEnd(null);
  };

  // Trigger haptic feedback if available
  const triggerHapticFeedback = () => {
    if (typeof window !== "undefined" && (window as any).triggerHapticFeedback) {
      (window as any).triggerHapticFeedback("light");
    }
  };

  // Apply swipe indicator styles
  useEffect(() => {
    if (!containerRef.current || !touchStart || !touchEnd || !isSwiping) return;
    
    const distanceX = touchEnd.x - touchStart.x;
    const distanceY = touchEnd.y - touchStart.y;
    const isHorizontalSwipe = Math.abs(distanceX) > Math.abs(distanceY);
    
    // Add visual feedback for swipe
    if (isHorizontalSwipe && Math.abs(distanceX) > threshold / 2) {
      containerRef.current.style.transform = `translateX(${distanceX / 10}px)`;
      containerRef.current.style.transition = "transform 0.1s ease";
    } else if (!isHorizontalSwipe && Math.abs(distanceY) > threshold / 2) {
      containerRef.current.style.transform = `translateY(${distanceY / 10}px)`;
      containerRef.current.style.transition = "transform 0.1s ease";
    }
    
    return () => {
      if (containerRef.current) {
        containerRef.current.style.transform = "";
        containerRef.current.style.transition = "";
      }
    };
  }, [touchStart, touchEnd, threshold, isSwiping]);

  return (
    <div
      ref={containerRef}
      className={`swipeable-container ${className}`}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      {children}
    </div>
  );
}
