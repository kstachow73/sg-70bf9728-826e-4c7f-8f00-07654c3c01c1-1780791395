
import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  width?: number;
  height?: number;
  className?: string;
}

export default function Logo({ width = 50, height = 50, className }: LogoProps) {
  return (
    <Link href="/" passHref>
      <div className={`relative ${className}`} style={{ width: `${width}px`, height: `${height}px` }}>
        <Image
          src="/image-maskb6tt.webp" 
          alt="A Healthier You Counseling Center Logo"
          fill
          sizes="(max-width: 768px) 30px, 40px"
          style={{ objectFit: "contain" }}
          priority
        />
      </div>
    </Link>
  );
}
