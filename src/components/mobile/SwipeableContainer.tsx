
import React, { useRef, useState, useEffect } from "react";

interface SwipeableContainerProps {
  children: React.ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  threshold?: number;
  preventDefaultTouchmove?: boolean;
  disableSwipeOnElements?: string[];
  className?: string;
}

/**
 * A container component that detects swipe gestures
 * 
 * @param children - The content to render
 * @param onSwipeLeft - Callback when swiped left
 * @param onSwipeRight - Callback when swiped right
 * @param onSwipeUp - Callback when swiped up
 * @param onSwipeDown - Callback when swiped down
 * @param threshold - Minimum distance in pixels to trigger a swipe
 * @param preventDefaultTouchmove - Whether to prevent default touchmove behavior
 * @param disableSwipeOnElements - Selectors for elements to disable swipe on
 * @param className - Additional CSS classes
 */
export default function SwipeableContainer({
  children,
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
  threshold = 50,
  preventDefaultTouchmove = false,
  disableSwipeOnElements = ["input", "textarea", "select", "button", "a", "[role=button]"],
  className = ""
}: SwipeableContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);
  const [touchEnd, setTouchEnd] = useState<{ x: number; y: number } | null>(null);
  const [isSwiping, setIsSwiping] = useState(false);
  
  // Handle touch start
  const handleTouchStart = (e: React.TouchEvent) => {
    // Check if touch started on a disabled element
    if (shouldDisableSwipe(e.target as HTMLElement)) {
      return;
    }
    
    const touchObj = e.targetTouches[0];
    setTouchStart({
      x: touchObj.clientX,
      y: touchObj.clientY
    });
    setTouchEnd(null);
    setIsSwiping(true);
  };
  
  // Handle touch move
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStart || !isSwiping) return;
    
    if (preventDefaultTouchmove) {
      e.preventDefault();
    }
    
    const touchObj = e.targetTouches[0];
    setTouchEnd({
      x: touchObj.clientX,
      y: touchObj.clientY
    });
  };
  
  // Handle touch end
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd || !isSwiping) return;
    
    const distanceX = touchEnd.x - touchStart.x;
    const distanceY = touchEnd.y - touchStart.y;
    const isHorizontalSwipe = Math.abs(distanceX) > Math.abs(distanceY);
    
    if (isHorizontalSwipe) {
      if (distanceX > threshold && onSwipeRight) {
        onSwipeRight();
      } else if (distanceX < -threshold && onSwipeLeft) {
        onSwipeLeft();
      }
    } else {
      if (distanceY > threshold && onSwipeDown) {
        onSwipeDown();
      } else if (distanceY < -threshold && onSwipeUp) {
        onSwipeUp();
      }
    }
    
    // Reset state
    setTouchStart(null);
    setTouchEnd(null);
    setIsSwiping(false);
  };
  
  // Check if swipe should be disabled on an element
  const shouldDisableSwipe = (element: HTMLElement): boolean => {
    return disableSwipeOnElements.some(selector => {
      if (element.matches(selector)) {
        return true;
      }
      
      // Check if any parent matches the selector
      let parent = element.parentElement;
      while (parent) {
        if (parent.matches(selector)) {
          return true;
        }
        parent = parent.parentElement;
      }
      
      return false;
    });
  };
  
  // Add passive touch event listeners for better performance
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    
    const touchStartHandler = (e: TouchEvent) => {
      const target = e.target as HTMLElement;
      if (shouldDisableSwipe(target)) return;
      
      const touchObj = e.targetTouches[0];
      setTouchStart({
        x: touchObj.clientX,
        y: touchObj.clientY
      });
      setTouchEnd(null);
      setIsSwiping(true);
    };
    
    const touchMoveHandler = (e: TouchEvent) => {
      if (!touchStart || !isSwiping) return;
      
      const touchObj = e.targetTouches[0];
      setTouchEnd({
        x: touchObj.clientX,
        y: touchObj.clientY
      });
    };
    
    const touchEndHandler = () => {
      handleTouchEnd();
    };
    
    // Use a local variable to store the reference
    const currentContainer = container;
    
    currentContainer.addEventListener("touchstart", touchStartHandler, { passive: !preventDefaultTouchmove });
    currentContainer.addEventListener("touchmove", touchMoveHandler, { passive: !preventDefaultTouchmove });
    currentContainer.addEventListener("touchend", touchEndHandler, { passive: true });
    
    return () => {
      if (currentContainer) {
        currentContainer.removeEventListener("touchstart", touchStartHandler);
        currentContainer.removeEventListener("touchmove", touchMoveHandler);
        currentContainer.removeEventListener("touchend", touchEndHandler);
      }
    };
  }, [touchStart, isSwiping, preventDefaultTouchmove, threshold, onSwipeLeft, onSwipeRight, onSwipeUp, onSwipeDown]);
  
  return (
    <div
      ref={containerRef}
      className={`swipeable-container ${className}`}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {children}
    </div>
  );
}
