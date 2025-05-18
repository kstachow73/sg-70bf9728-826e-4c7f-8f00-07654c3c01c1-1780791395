
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

// Export as a client-only component
const AnnouncementBannerComponent = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100 py-5 shadow-sm overflow-hidden border-b border-amber-200">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px] relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center mb-4 md:mb-0">
            <div className="flex-shrink-0 mr-5">
              <Image 
                src="/ahycc-transparent-logo-mar6gb1g.png"
                alt="A Healthier You Counseling Center Logo"
                width={80}
                height={80}
                className="object-contain drop-shadow-sm"
                priority
              />
            </div>
            
            <div className="text-center md:text-left">
              <Link href="/" className="font-bold text-2xl md:text-3xl tracking-tight text-amber-800 hover:text-amber-700 transition-colors">
                A Healthier You Counseling Center
              </Link>
              <p className="text-lg font-medium text-amber-700 mt-1">
                Empowering you to thrive, not just survive
              </p>
            </div>
          </div>
          
          <div className="flex flex-col items-center md:items-end">
            <div className="flex items-center mb-2">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-amber-300 mr-3 bg-white">
                <Image 
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
                  alt="Kevin B. Stachowiak, MSW, LMSW"
                  width={48}
                  height={48}
                  className="object-cover w-full h-full"
                />
              </div>
              <div>
                <p className="text-lg font-bold text-amber-800">
                  Kevin B. Stachowiak, MSW, LMSW
                </p>
                <p className="text-sm text-amber-700">
                  Licensed Master Social Worker
                </p>
              </div>
            </div>
            
            <div className="flex items-center">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-amber-200 text-amber-800">
                Grand Blanc, MI
              </span>
              <a 
                href="tel:+18662272708" 
                className="ml-3 text-base font-medium text-amber-800 hover:text-amber-600 transition-colors flex items-center"
              >
                (866) 227-2708
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Export as a client-only component with SSR completely disabled
export default dynamic(() => Promise.resolve(AnnouncementBannerComponent), { ssr: false });
