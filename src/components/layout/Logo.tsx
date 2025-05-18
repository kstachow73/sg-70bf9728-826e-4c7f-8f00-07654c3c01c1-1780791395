
"use client";

import Link from "next/link";
import Image from "next/image";
import ClientOnly from "@/components/ClientOnly";

interface LogoProps {
  width?: number;
  height?: number;
  className?: string;
}

export default function Logo({ width = 50, height = 50, className }: LogoProps) {
  return (
    <Link href="/" passHref>
      <div className={`relative ${className}`} style={{ width: `${width}px`, height: `${height}px` }}>
        <ClientOnly>
          <Image
            src="/image-maskb6tt.webp" 
            alt="A Healthier You Counseling Center Logo"
            width={width}
            height={height}
            className="object-contain"
            priority
          />
        </ClientOnly>
      </div>
    </Link>
  );
}
