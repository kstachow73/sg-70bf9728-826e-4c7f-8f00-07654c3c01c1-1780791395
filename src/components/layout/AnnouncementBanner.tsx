
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

const AnnouncementBannerComponent = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative bg-gradient-to-r from-amber-50 via-amber-100 to-amber-50 py-6">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center mb-4 md:mb-0">
            <div className="flex-shrink-0 mr-6">
              <Image 
                src="/ahycc-transparent-logo-mar6gb1g.png"
                alt="A Healthier You Counseling Center Logo"
                width={80}
                height={80}
                className="object-contain"
                priority
              />
            </div>
            
            <div className="text-center md:text-left">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">
                A Healthier You Counseling Center
              </h1>
              <p className="text-lg md:text-xl text-amber-700 mt-1">
                Empowering you to thrive, not just survive
              </p>
            </div>
          </div>
          
          <div className="flex items-center">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-amber-200">
                <Image 
                  src="/portrait-bottom-right-maspdqw7.png"
                  alt="Kevin B. Stachowiak, MSW, LMSW"
                  width={64}
                  height={64}
                  className="object-cover w-full h-full"
                />
              </div>
              <div>
                <p className="text-xl font-bold text-gray-900">
                  Kevin B. Stachowiak, MSW, LMSW
                </p>
                <p className="text-base text-gray-600">
                  Licensed Masters Social Worker
                </p>
                <div className="flex items-center mt-1">
                  <span className="text-sm text-gray-600">
                    Grand Blanc, MI
                  </span>
                  <span className="mx-2">•</span>
                  <a 
                    href="tel:+18662272708" 
                    className="text-sm font-medium text-amber-600 hover:text-amber-700"
                  >
                    (866) 227-2708
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default dynamic(() => Promise.resolve(AnnouncementBannerComponent), { ssr: false });
