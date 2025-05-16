
import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center">
      <div className="relative h-12 w-48 overflow-hidden rounded-md bg-gradient-to-r from-amber-600 to-amber-700">
        {/* The background is a gradient from amber-600 to amber-700 */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Image
            src="/ahycc-transparent-logo-mar6gb1g.png"
            alt="A Healthier You Counseling Center Logo"
            width={180}
            height={45}
            className="object-contain"
            priority
          />
        </div>
      </div>
    </Link>
  );
}
