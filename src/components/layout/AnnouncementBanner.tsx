
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

// Export as a client-only component
const AnnouncementBannerComponent = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative bg-gradient-to-r from-amber-700 to-amber-600 text-white py-4 px-4 shadow-md">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="flex flex-col items-center justify-center">
          <div className="flex items-center space-x-4 mb-2">
            <div className="flex-shrink-0">
              <Image 
                src="/ahycc-transparent-logo-matz3jhl.png"
                alt="A Healthier You Counseling Center Logo"
                width={100}
                height={100}
                className="object-contain drop-shadow-lg"
                priority
              />
            </div>
            <div className="text-center">
              <Link href="/" className="font-bold text-xl sm:text-2xl md:text-3xl tracking-tight hover:text-amber-100 transition-colors">
                A Healthier You Counseling Center
              </Link>
              <p className="text-sm sm:text-base md:text-lg font-medium text-amber-100 mt-1">
                Empowering you to thrive, not just survive. Compassionate mental health therapy in Grand Blanc, Michigan.
              </p>
              <p className="text-xs sm:text-sm text-amber-200 mt-1">
                Kevin B. Stachowiak, MSW, LMSW
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-300 opacity-30"></div>
    </div>
  );
};

// Export as a client-only component with SSR completely disabled
export default dynamic(() => Promise.resolve(AnnouncementBannerComponent), { ssr: false });
