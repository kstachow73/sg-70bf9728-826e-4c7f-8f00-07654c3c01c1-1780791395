
import dynamic from "next/dynamic";
import StaticLocationMap from "./StaticLocationMap";

// Dynamically import the GoogleMap component with SSR disabled
const GoogleMapClient = dynamic(() => import("./GoogleMap"), {
  ssr: false,
  loading: () => <StaticLocationMapLoader />
});

// Loading component that exactly matches the static fallback
function StaticLocationMapLoader() {
  return (
    <StaticLocationMap address="10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439" />
  );
}

interface ClientSideGoogleMapProps {
  address: string;
  className?: string;
  height?: string;
  zoom?: number;
  apiKey?: string;
}

export default function ClientSideGoogleMap({
  address,
  className,
  height,
  zoom,
  apiKey = "AIzaSyA0o8gm1KCgzgucvn9Lr16kL4DD5fFzb8g" // Hardcoded API key as fallback
}: ClientSideGoogleMapProps) {
  // Log the API key (without revealing the full key) to help with debugging
  console.log("Google Maps API Key available:", !!apiKey);
  
  return (
    <GoogleMapClient 
      address={address} 
      className={className} 
      height={height} 
      zoom={zoom} 
      apiKey={apiKey}
      showNearbyLandmarks={true}
    />
  );
}
