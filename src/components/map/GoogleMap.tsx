
"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { MapPin } from "lucide-react";
import StaticLocationMap from "./StaticLocationMap";

interface GoogleMapProps {
  address: string;
  className?: string;
  height?: string;
  zoom?: number;
  apiKey?: string;
}

// Add global type for window with Google Maps callback
declare global {
  interface Window {
    initGoogleMap?: () => void;
    google?: any;
  }
}

export default function GoogleMap({ 
  address, 
  className = "h-48", 
  height = "100%", 
  zoom = 15,
  apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ""
}: GoogleMapProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [mapError, setMapError] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const encodedAddress = encodeURIComponent(address);
  const googleMapsUrl = `https://maps.google.com/?q=${encodedAddress}`;

  // Memoize the initializeMap function to avoid dependency issues
  const initializeMap = useCallback(() => {
    if (!mapRef.current || !window.google || !window.google.maps) return;

    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ address }, (results: any, status: string) => {
      if (status === "OK" && results && results[0]) {
        const map = new window.google.maps.Map(mapRef.current, {
          center: results[0].geometry.location,
          zoom: zoom,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
        });

        new window.google.maps.Marker({
          map: map,
          position: results[0].geometry.location,
          animation: window.google.maps.Animation.DROP,
        });
      } else {
        setMapError(true);
      }
    });
  }, [address, zoom]);

  useEffect(() => {
    // Only run on client side
    if (typeof window === "undefined") return;

    // Check if Google Maps API is already loaded
    if (window.google && window.google.maps) {
      initializeMap();
      return;
    }

    // Load Google Maps API
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&callback=initGoogleMap`;
    script.async = true;
    script.defer = true;
    script.onerror = () => {
      setMapError(true);
    };

    // Define the callback function
    window.initGoogleMap = () => {
      setIsLoaded(true);
    };

    document.head.appendChild(script);

    return () => {
      // Clean up
      if (window.initGoogleMap) {
        delete window.initGoogleMap;
      }
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [initializeMap, apiKey]);

  useEffect(() => {
    if (isLoaded) {
      initializeMap();
    }
  }, [isLoaded, initializeMap]);

  // If there's an error or the map isn't loaded yet, show the static fallback
  if (mapError || !isLoaded) {
    return <StaticLocationMap address={address} className={className} />;
  }

  return (
    <div className={`relative rounded-lg overflow-hidden shadow-sm border border-gray-200 ${className}`}>
      <div ref={mapRef} style={{ height }} className="w-full"></div>
      <a 
        href={googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-2 right-2 bg-white px-3 py-1 rounded-full text-xs font-medium text-sage-700 shadow-sm border border-sage-200 hover:bg-sage-50 transition-colors"
      >
        <span className="flex items-center">
          <MapPin className="h-3 w-3 mr-1" /> View on Google Maps
        </span>
      </a>
    </div>
  );
}
