
import { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Phone, MapPin } from "lucide-react";

const AnnouncementBannerComponent = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-white py-2">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <MapPin className="h-4 w-4" />
            <span className="text-sm font-medium">10751 S. Saginaw Street, Suite L, Grand Blanc, MI</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <a href="tel:+18662272708" className="text-sm font-medium hover:underline">
                (866) 227-2708
              </a>
            </div>
            
            <div className="hidden md:block h-4 w-px bg-white/30"></div>
            
            <div className="hidden md:flex items-center gap-2">
              <div className="w-6 h-6 rounded-full overflow-hidden border border-white/40">
                <Image 
                  src="/portrait-bottom-right-maspdqw7.png"
                  alt="Kevin B. Stachowiak"
                  width={24}
                  height={24}
                  className="object-cover w-full h-full"
                />
              </div>
              <span className="text-sm font-medium">Kevin B. Stachowiak, MSW, LMSW</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default dynamic(() => Promise.resolve(AnnouncementBannerComponent), { ssr: false });
