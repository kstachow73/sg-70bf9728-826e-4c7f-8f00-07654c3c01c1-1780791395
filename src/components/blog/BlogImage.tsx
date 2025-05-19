
"use client";

import Image from "next/image";

interface BlogImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export default function BlogImage({ src, alt, className, priority = false }: BlogImageProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </div>
  );
}
