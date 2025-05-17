
import { useState, useEffect } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface AnnouncementBannerProps {
  text?: string;
  showCloseButton?: boolean;
  className?: string;
}

export default function AnnouncementBanner({
  text = "A Healthier You Counseling Center",
  showCloseButton = false,
  className = "",
}: AnnouncementBannerProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Add entrance animation
    const timer = setTimeout(() => {
      setIsAnimating(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsAnimating(false);
    setTimeout(() => {
      setIsVisible(false);
    }, 300);
  };

  if (!isVisible) return null;

  return (
    <div
      className={`bg-gradient-to-r from-amber-500 to-amber-600 text-white transition-all duration-300 ${
        isAnimating ? "opacity-100" : "opacity-0"
      } ${className}`}
      role="banner"
      aria-label="Site announcement"
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="flex items-center justify-between py-3 md:py-4 relative">
          <div className="flex-shrink-0">
            <Link href="/">
              <div className="relative h-16 w-56 md:h-20 md:w-72">
                <Image
                  src="/ahycc-transparent-logo-mar6gb1g.png"
                  alt="A Healthier You Counseling Center Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </Link>
          </div>
          
          <div className="text-center font-bold tracking-wide flex-grow">
            <span className="inline-block text-xl md:text-3xl transform transition-transform duration-500 hover:scale-105">
              {text}
            </span>
          </div>
          
          <div className="flex-shrink-0 w-56 md:w-72">
            {showCloseButton && (
              <button
                onClick={handleClose}
                className="p-1 rounded-full hover:bg-white/20 transition-colors"
                aria-label="Close announcement"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
