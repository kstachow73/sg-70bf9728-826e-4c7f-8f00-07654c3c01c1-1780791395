
import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center">
      <div className="relative h-10 w-40">
        <Image
          src="/ahycc-transparent-logo-mar6gb1g.png"
          alt="A Healthier You Counseling Center Logo"
          width={160}
          height={40}
          className="object-contain"
          priority
        />
      </div>
    </Link>
  );
}
