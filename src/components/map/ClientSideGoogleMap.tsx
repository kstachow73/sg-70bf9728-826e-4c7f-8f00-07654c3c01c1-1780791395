
"use client";

import { useEffect, useState, useMemo } from "react";
import { Loader } from "@googlemaps/js-api-loader";
import ClientOnlyWithFallback from "@/components/ClientOnlyWithFallback";
import { ErrorBoundary } from "@/components/ErrorBoundary";

interface ClientSideGoogleMapProps {
  address: string;
  height?: string;
  width?: string;
  zoom?: number;
  className?: string;
  apiKey?: string;
  onLoad?: () => void;
  onError?: (error: Error) => void;
}

export default function ClientSideGoogleMap({
  address,
  height = "400px",
  width = "100%",
  zoom = 15,
  className,
  apiKey,
  onLoad,
  onError
}: ClientSideGoogleMapProps) {
  const [mapElement, setMapElement] = useState<HTMLDivElement | null>(null);
  const [loadError, setLoadError] = useState<Error | null>(null);
  const [currentKeyIndex, setCurrentKeyIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  
  // Use provided API key or fallback to environment variables
  const API_KEYS = useMemo(() => {
    const envKeys = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEYS?.split(",") || [];
    const mainKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    const allKeys = mainKey ? [mainKey, ...envKeys] : envKeys;
    return apiKey ? [apiKey, ...allKeys] : allKeys;
  }, [apiKey]);

  useEffect(() => {
    if (!mapElement || currentKeyIndex >= API_KEYS.length) return;

    const initializeMap = async () => {
      try {
        setIsLoading(true);
        console.log(`Attempting to load map with API key index: ${currentKeyIndex}`);
        
        const loader = new Loader({
          apiKey: API_KEYS[currentKeyIndex],
          version: "weekly",
          libraries: ["places"]
        });

        const google = await loader.load();
        const geocoder = new google.maps.Geocoder();

        const geocodeResult = await new Promise<google.maps.LatLng>((resolve, reject) => {
          geocoder.geocode({ address }, (results, status) => {
            if (status === google.maps.GeocoderStatus.OK && results?.[0]) {
              resolve(results[0].geometry.location);
            } else {
              reject(new Error(`Geocoding failed: ${status}`));
            }
          });
        });

        const map = new google.maps.Map(mapElement, {
          center: geocodeResult,
          zoom,
          mapTypeControl: false,
          fullscreenControl: false,
          styles: [
            {
              featureType: "poi",
              elementType: "labels",
              stylers: [{ visibility: "off" }]
            }
          ]
        });

        const marker = new google.maps.Marker({
          position: geocodeResult,
          map,
          title: address,
          animation: google.maps.Animation.DROP
        });

        // Add info window with address
        const infoWindow = new google.maps.InfoWindow({
          content: `
            <div style="padding: 8px; max-width: 200px;">
              <p style="margin: 0; font-weight: bold;">A Healthier You Counseling Center</p>
              <p style="margin: 4px 0 0 0;">${address}</p>
            </div>
          `
        });

        marker.addListener("click", () => {
          infoWindow.open(map, marker);
        });

        // Auto-open info window on load
        infoWindow.open(map, marker);

        onLoad?.();
        setLoadError(null);
        setIsLoading(false);
      } catch (error) {
        console.error("Map loading error:", error);
        if (currentKeyIndex < API_KEYS.length - 1) {
          console.log(`Trying next API key at index: ${currentKeyIndex + 1}`);
          setCurrentKeyIndex(prev => prev + 1);
        } else {
          setLoadError(error as Error);
          setIsLoading(false);
          onError?.(error as Error);
        }
      }
    };

    initializeMap();
  }, [mapElement, address, zoom, currentKeyIndex, API_KEYS, onLoad, onError]);

  return (
    <ErrorBoundary>
      <ClientOnlyWithFallback
        fallback={
          <div 
            style={{ 
              height, 
              width, 
              backgroundColor: "#f0f0f0", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              borderRadius: "0.5rem"
            }}
          >
            Loading map...
          </div>
        }
      >
        <div
          ref={setMapElement}
          style={{ height, width }}
          className={`rounded-lg overflow-hidden ${className || ""}`}
          role="region"
          aria-label={`Map showing location: ${address}`}
        />
        {loadError && !isLoading && (
          <div className="text-center mt-4 p-4 bg-red-50 text-red-700 rounded-lg">
            Unable to load map. Please try refreshing the page or check your internet connection.
          </div>
        )}
      </ClientOnlyWithFallback>
    </ErrorBoundary>
  );
}
