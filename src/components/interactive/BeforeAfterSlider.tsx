
"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import ClientOnly from "@/components/ClientOnly";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  height?: number;
  className?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Before",
  afterLabel = "After",
  height = 300,
  className = "",
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleTouchStart = () => {
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const calculateSliderPosition = (clientX: number) => {
    if (!containerRef.current || !isMounted.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const containerWidth = containerRect.width;
    const containerLeft = containerRect.left;
    
    // Calculate position as a percentage
    let newPosition = ((clientX - containerLeft) / containerWidth) * 100;
    
    // Clamp the position between 0 and 100
    newPosition = Math.max(0, Math.min(100, newPosition));
    
    setSliderPosition(newPosition);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !isMounted.current) return;
    calculateSliderPosition(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging || !e.touches[0] || !isMounted.current) return;
    calculateSliderPosition(e.touches[0].clientX);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleTouchEnd);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isDragging]);

  return (
    <ClientOnly fallback={
      <div 
        className={`relative select-none ${className}`}
        style={{ height: `${height}px`, backgroundColor: "#f3f4f6" }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-gray-500">Loading comparison slider...</p>
        </div>
      </div>
    }>
      <div 
        ref={containerRef}
        className={`relative select-none ${className}`}
        style={{ height: `${height}px` }}
      >
        {/* Before Image (Full Width) */}
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={beforeImage}
            alt={beforeLabel}
            fill
            style={{ objectFit: "cover" }}
            unoptimized
          />
          <div className="absolute top-4 left-4 bg-black/70 text-white px-2 py-1 text-sm rounded">
            {beforeLabel}
          </div>
        </div>
        
        {/* After Image (Partial Width based on slider) */}
        <div 
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <Image
            src={afterImage}
            alt={afterLabel}
            fill
            style={{ objectFit: "cover" }}
            unoptimized
          />
          <div className="absolute top-4 left-4 bg-black/70 text-white px-2 py-1 text-sm rounded">
            {afterLabel}
          </div>
        </div>
        
        {/* Slider Handle */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize"
          style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
        >
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full border-2 border-gray-300 flex items-center justify-center">
            <div className="flex flex-col items-center justify-center">
              <span className="transform -rotate-90 text-xs text-gray-500">◄</span>
              <span className="transform rotate-90 text-xs text-gray-500">◄</span>
            </div>
          </div>
        </div>
      </div>
    </ClientOnly>
  );
}
