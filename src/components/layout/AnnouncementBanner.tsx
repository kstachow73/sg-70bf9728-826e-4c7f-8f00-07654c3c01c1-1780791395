
import { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Phone, MapPin } from "lucide-react";

const AnnouncementBannerComponent = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-amber-600 text-white py-2">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-1.5" />
              <span className="text-sm font-medium">10751 S. Saginaw St, Suite L, Grand Blanc, MI</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Phone className="h-4 w-4 mr-1.5" />
              <a href="tel:+18662272708" className="text-sm font-medium hover:underline">
                (866) 227-2708
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default dynamic(() => Promise.resolve(AnnouncementBannerComponent), { ssr: false });
