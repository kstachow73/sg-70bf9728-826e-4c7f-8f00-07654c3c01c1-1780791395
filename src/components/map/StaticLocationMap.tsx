
import { MapPin } from "lucide-react";
import Link from "next/link";

interface StaticLocationMapProps {
  address: string;
  className?: string;
}

export default function StaticLocationMap({ address, className = "h-48" }: StaticLocationMapProps) {
  // Encode the address for use in a Google Maps URL
  const encodedAddress = encodeURIComponent(address);
  const googleMapsUrl = `https://maps.google.com/?q=${encodedAddress}`;
  
  return (
    <div className={`bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200 ${className}`}>
      <Link 
        href={googleMapsUrl}
        target="_blank" 
        rel="noopener noreferrer"
        className="block h-full w-full relative"
      >
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="text-center p-4">
            <MapPin className="h-8 w-8 text-sage-600 mx-auto mb-2" />
            <p className="font-medium text-gray-900">A Healthier You Counseling Center</p>
            <p className="text-sm text-gray-600">10751 S. Saginaw St, Suite L</p>
            <p className="text-sm text-gray-600">Grand Blanc, MI 48439</p>
            <p className="text-xs text-sage-600 mt-2">Click to view on Google Maps</p>
          </div>
        </div>
      </Link>
    </div>
  );
}
