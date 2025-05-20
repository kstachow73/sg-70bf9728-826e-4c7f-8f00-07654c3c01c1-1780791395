
import dynamic from "next/dynamic";
import StaticLocationMap from "./StaticLocationMap";
import { useEffect, useState } from "react";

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
  apiKey
}: ClientSideGoogleMapProps) {
  const [googleMapsApiKey, setGoogleMapsApiKey] = useState<string | undefined>(apiKey);
  
  // Try to get API key from environment if not provided as prop
  useEffect(() => {
    if (!apiKey) {
      // Use environment variable as fallback
      const envApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
      if (envApiKey) {
        setGoogleMapsApiKey(envApiKey);
        console.log("Using Google Maps API Key from environment");
      } else {
        // Hardcoded fallback as last resort
        setGoogleMapsApiKey("AIzaSyA0o8gm1KCgzgucvn9Lr16kL4DD5fFzb8g");
        console.log("Using fallback Google Maps API Key");
      }
    }
  }, [apiKey]);
  
  // Log the API key status (without revealing the full key) to help with debugging
  useEffect(() => {
    console.log("Google Maps API Key available:", !!googleMapsApiKey);
    if (!googleMapsApiKey) {
      console.warn("No Google Maps API key available - map may not display correctly");
    }
  }, [googleMapsApiKey]);
  
  return (
    <GoogleMapClient 
      address={address} 
      className={className} 
      height={height} 
      zoom={zoom} 
      apiKey={googleMapsApiKey}
      showNearbyLandmarks={true}
    />
  );
}
