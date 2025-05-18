
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

interface LogoProps {
  width?: number;
  height?: number;
  className?: string;
}

const LogoComponent = ({ width = 50, height = 50, className }: LogoProps) => {
  return (
    <Link href="/" passHref>
      <div className={`relative ${className}`} style={{ width: `${width}px`, height: `${height}px` }}>
        <Image
          src="/image-maskb6tt.webp" 
          alt="A Healthier You Counseling Center Logo"
          width={width}
          height={height}
          className="object-contain"
          priority
        />
      </div>
    </Link>
  );
};

// Export as a client-only component with SSR completely disabled
export default dynamic(() => Promise.resolve(LogoComponent), { ssr: false });
