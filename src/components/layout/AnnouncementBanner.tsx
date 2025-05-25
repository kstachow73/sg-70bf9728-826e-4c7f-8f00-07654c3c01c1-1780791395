
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

const AnnouncementBannerComponent = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-sage-50 via-sage-100 to-sage-50 py-2">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-4 mb-2 md:mb-0">
            <div className="flex-shrink-0">
              <Image 
                src="/ahycc-transparent-logo-mar6gb1g.png"
                alt="A Healthier You Counseling Center Logo"
                width={40}
                height={40}
                className="object-contain"
                priority
              />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-lg md:text-xl font-bold text-gray-900">
                A Healthier You Counseling Center
              </h1>
              <p className="text-sm text-sage-700">
                Helping you to thrive, not just survive
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-sage-200">
              <Image 
                src="/portrait-bottom-right-maspdqw7.png"
                alt="Kevin B. Stachowiak, MSW, LMSW"
                width={40}
                height={40}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="text-center md:text-left">
              <p className="text-sm font-semibold text-gray-900">
                Kevin B. Stachowiak, MSW, LMSW
              </p>
              <div className="flex items-center text-xs text-gray-600">
                <span>Grand Blanc, MI</span>
                <span className="mx-1">•</span>
                <a 
                  href="tel:+18662272708" 
                  className="font-medium text-sage-600 hover:text-sage-700"
                >
                  (866) 227-2708
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default dynamic(() => Promise.resolve(AnnouncementBannerComponent), { ssr: false });
