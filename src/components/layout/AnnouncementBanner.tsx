
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

// Export as a client-only component
const AnnouncementBannerComponent = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 text-white py-3 shadow-md overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-center md:justify-between">
          <div className="flex items-center space-x-3 mb-2 md:mb-0">
            <div className="flex-shrink-0 bg-white/10 p-1.5 rounded-full backdrop-blur-sm">
              <Image 
                src="/ahycc-transparent-logo-mar6gb1g.png"
                alt="A Healthier You Counseling Center Logo"
                width={60}
                height={60}
                className="object-contain drop-shadow-md"
                priority
              />
            </div>
            <div className="text-center md:text-left">
              <Link href="/" className="font-bold text-xl sm:text-2xl tracking-tight hover:text-amber-100 transition-colors">
                A Healthier You Counseling Center
              </Link>
              <p className="text-sm font-medium text-amber-100 mt-0.5">
                Empowering you to thrive, not just survive
              </p>
            </div>
          </div>
          
          <div className="flex flex-col items-center md:items-end">
            <p className="text-sm font-medium">
              Kevin B. Stachowiak, MSW, LMSW
            </p>
            <div className="flex items-center mt-1">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-800/40 text-amber-100">
                Grand Blanc, MI
              </span>
              <a 
                href="tel:+18662272708" 
                className="ml-3 text-sm font-medium hover:text-amber-200 transition-colors flex items-center"
              >
                (866) 227-2708
              </a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Subtle bottom border */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-amber-300/20 via-amber-200/30 to-amber-300/20"></div>
    </div>
  );
};

// Export as a client-only component with SSR completely disabled
export default dynamic(() => Promise.resolve(AnnouncementBannerComponent), { ssr: false });
