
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
}

export default function ClientSideGoogleMap({
  address,
  className,
  height,
  zoom
}: ClientSideGoogleMapProps) {
  return (
    <GoogleMapClient 
      address={address} 
      className={className} 
      height={height} 
      zoom={zoom} 
    />
  );
}
