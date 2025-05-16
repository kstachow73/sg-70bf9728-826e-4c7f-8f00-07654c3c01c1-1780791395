
import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center">
      <div className="relative h-12 w-48">
        <Image
          src="/ahycc-transparent-logo-mar6gb1g.png"
          alt="A Healthier You Counseling Center Logo"
          width={180}
          height={45}
          className="object-contain"
          priority
        />
      </div>
    </Link>
  );
}
