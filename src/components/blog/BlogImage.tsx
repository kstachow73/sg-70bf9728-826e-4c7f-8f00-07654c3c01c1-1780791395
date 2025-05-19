
"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";

interface BlogImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export default function BlogImage({ src, alt, className, priority = false }: BlogImageProps) {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!imageError ? (
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onError={handleImageError}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-amber-50 border border-amber-200">
          <div className="flex flex-col items-center justify-center text-amber-600 p-4 text-center">
            <ImageOff className="h-12 w-12 mb-2 opacity-70" />
            <p className="text-sm font-medium">{alt || "Image not available"}</p>
          </div>
        </div>
      )}
    </div>
  );
}
