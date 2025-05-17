
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Logo() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Link href="/" className="flex items-center">
      <div className={`relative transition-all duration-300 ${scrolled ? "h-8 w-28" : "h-10 w-36"}`}>
        <Image
          src="/ahycc-transparent-logo-mar6gb1g.png"
          alt="A Healthier You Counseling Center Logo"
          fill
          className="object-contain"
          priority
        />
      </div>
    </Link>
  );
}
