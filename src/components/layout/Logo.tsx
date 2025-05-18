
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
        <img
          src="/image-maskb6tt.webp" 
          alt="A Healthier You Counseling Center Logo"
          className="w-full h-full object-contain"
        />
      </div>
    </Link>
  );
}
