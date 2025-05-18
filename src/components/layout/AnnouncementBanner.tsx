
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

// Export as a client-only component
const AnnouncementBannerComponent = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 py-6 shadow-sm overflow-hidden border-b border-primary/20">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(#2dd4bf_1px,transparent_1px)] [background-size:16px_16px]"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px] relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center mb-4 md:mb-0">
            <div className="flex-shrink-0 mr-5">
              <Image 
                src="/ahycc-transparent-logo-mar6gb1g.png"
                alt="A Healthier You Counseling Center Logo"
                width={100}
                height={100}
                className="object-contain drop-shadow-sm"
                priority
              />
            </div>
            
            <div className="text-center md:text-left">
              <Link href="/" className="font-bold text-2xl md:text-4xl tracking-tight text-primary-foreground hover:text-primary transition-colors">
                A Healthier You Counseling Center
              </Link>
              <p className="text-xl font-medium text-primary/80 mt-1">
                Empowering you to thrive, not just survive
              </p>
            </div>
          </div>
          
          <div className="flex flex-col items-center md:items-end">
            <div className="flex items-center mb-2">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary/30 mr-3 bg-white">
                <Image 
                  src="/portrait-bottom-right-maspdqw7.png"
                  alt="Kevin B. Stachowiak, MSW, LMSW"
                  width={64}
                  height={64}
                  className="object-cover w-full h-full"
                />
              </div>
              <div>
                <p className="text-xl font-bold text-primary-foreground">
                  Kevin B. Stachowiak, MSW, LMSW
                </p>
                <p className="text-base text-primary/80">
                  Licensed Masters Social Worker
                </p>
              </div>
            </div>
            
            <div className="flex items-center">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary">
                Grand Blanc, MI
              </span>
              <a 
                href="tel:+18662272708" 
                className="ml-3 text-base font-medium text-primary hover:text-primary/80 transition-colors flex items-center"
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
