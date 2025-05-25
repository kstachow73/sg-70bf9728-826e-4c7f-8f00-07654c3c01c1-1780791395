
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

const AnnouncementBannerComponent = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-sage-50 via-sage-100 to-sage-50 py-3">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-6 mb-3 md:mb-0">
            <div className="flex-shrink-0">
              <Image 
                src="/ahycc-transparent-logo-mar6gb1g.png"
                alt="A Healthier You Counseling Center Logo"
                width={60}
                height={60}
                className="object-contain"
                priority
              />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900">
                A Healthier You Counseling Center
              </h1>
              <p className="text-base md:text-lg text-sage-700 font-medium">
                Grand Blanc's trusted mental health provider
              </p>
              <p className="text-sm md:text-base text-sage-600">
                Helping you to thrive, not just survive
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-sage-200">
              <Image 
                src="/portrait-bottom-right-maspdqw7.png"
                alt="Kevin B. Stachowiak, MSW, LMSW"
                width={64}
                height={64}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="text-center md:text-left">
              <p className="text-base md:text-lg font-bold text-gray-900">
                Kevin B. Stachowiak, MSW, LMSW
              </p>
              <p className="text-sm md:text-base text-gray-700 font-medium">
                Licensed Masters Social Worker
              </p>
              <div className="flex items-center text-sm md:text-base text-gray-600 mt-1">
                <span className="font-medium">Grand Blanc, MI</span>
                <span className="mx-2">•</span>
                <a 
                  href="tel:+18662272708" 
                  className="font-bold text-sage-600 hover:text-sage-700"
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
