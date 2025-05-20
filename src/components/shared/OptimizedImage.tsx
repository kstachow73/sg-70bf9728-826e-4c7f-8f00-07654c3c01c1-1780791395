
import Image, { ImageProps } from "next/image";
import { useImageLoading } from "@/hooks/useImageLoading";
import { useState } from "react";

interface OptimizedImageProps extends Omit<ImageProps, "onLoadingComplete" | "onError"> {
  fallback?: React.ReactNode;
  lowQualitySrc?: string;
}

export default function OptimizedImage({
  src,
  alt,
  fallback,
  lowQualitySrc,
  className,
  ...props
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Handle loading state and errors
  const handleLoad = () => {
    setIsLoaded(true);
  };
  
  return (
    <div className={`relative ${className}`} style={{ overflow: "hidden" }}>
      {!isLoaded && fallback && (
        <div className="absolute inset-0 z-10">
          {fallback}
        </div>
      )}
      
      {lowQualitySrc && !isLoaded && (
        <div className="absolute inset-0 z-0">
          <Image
            src={lowQualitySrc}
            alt=""
            fill
            className="object-cover blur-md scale-105"
            aria-hidden="true"
            {...props}
          />
        </div>
      )}
      
      <Image
        src={src}
        alt={alt}
        className={`transition-opacity duration-300 ${isLoaded ? "opacity-100" : "opacity-0"}`}
        onLoadingComplete={handleLoad}
        {...props}
      />
    </div>
  );
}
