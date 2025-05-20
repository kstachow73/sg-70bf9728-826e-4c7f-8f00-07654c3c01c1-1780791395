
import { useState, useEffect } from "react";
import Image, { ImageProps } from "next/image";

interface LazyImageProps extends Omit<ImageProps, "onLoadingComplete"> {
  lowQualitySrc?: string;
  fallback?: React.ReactNode;
  blurEffect?: boolean;
  loadingIndicator?: React.ReactNode;
}

export default function LazyImage({
  src,
  alt,
  lowQualitySrc,
  fallback,
  blurEffect = true,
  loadingIndicator,
  className,
  ...props
}: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);
  
  // Reset state when src changes
  useEffect(() => {
    setIsLoaded(false);
    setError(false);
  }, [src]);
  
  // Handle successful load
  const handleLoad = () => {
    setIsLoaded(true);
  };
  
  // Handle load error
  const handleError = () => {
    setError(true);
  };
  
  // If there's an error and fallback is provided, show fallback
  if (error && fallback) {
    return <>{fallback}</>;
  }
  
  return (
    <div className={`relative overflow-hidden ${className || ""}`}>
      {/* Show loading indicator or low quality image while loading */}
      {!isLoaded && (
        <div className="absolute inset-0 z-10">
          {loadingIndicator || (
            lowQualitySrc ? (
              <Image
                src={lowQualitySrc}
                alt=""
                fill
                className={`object-cover ${blurEffect ? 'blur-md scale-105' : ''}`}
                aria-hidden="true"
                sizes={props.sizes || "(max-width: 768px) 100vw, 50vw"}
              />
            ) : (
              <div className="w-full h-full bg-gray-200 animate-pulse" />
            )
          )}
        </div>
      )}
      
      {/* Main image */}
      <Image
        src={src}
        alt={alt}
        className={`transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        onLoadingComplete={handleLoad}
        onError={handleError}
        {...props}
      />
    </div>
  );
}
