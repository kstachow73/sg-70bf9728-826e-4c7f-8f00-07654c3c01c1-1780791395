
import { useState } from "react";
import { X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AnnouncementBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative bg-amber-600 text-white py-3 px-4">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 mx-auto">
            <div className="hidden sm:block">
              <Image 
                src="/portrait-bottom-right-maspdqw7.png"
                alt="A Healthier You Counseling Center Logo"
                width={40}
                height={40}
                className="rounded-full border-2 border-white"
              />
            </div>
            <div className="text-center">
              <Link href="/" className="font-bold text-lg sm:text-xl">
                A Healthier You Counseling Center
              </Link>
              <p className="text-sm sm:text-base font-medium text-amber-100">
                Empowering You to Thrive, Not Just Survive
              </p>
            </div>
          </div>
          <button 
            onClick={() => setIsVisible(false)}
            className="text-white hover:text-amber-200 transition-colors"
            aria-label="Close announcement"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
