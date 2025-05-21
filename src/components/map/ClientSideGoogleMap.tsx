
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
  
  // Use provided API key or fallback to environment variables
  // Using useMemo to avoid recreating this array on every render
  const API_KEYS = useMemo(() => {
    const BACKUP_API_KEYS = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEYS?.split(",") || [];
    return apiKey ? [apiKey, ...BACKUP_API_KEYS] : BACKUP_API_KEYS;
  }, [apiKey]);

  useEffect(() => {
    if (!mapElement || currentKeyIndex >= API_KEYS.length) return;

    const initializeMap = async () => {
      try {
        console.log(`Attempting to load map with API key index: ${currentKeyIndex}`);
        
        const loader = new Loader({
          apiKey: API_KEYS[currentKeyIndex],
          version: "weekly"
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
          title: address
        });

        // Add info window with address
        const infoWindow = new google.maps.InfoWindow({
          content: `<div style="padding: 8px; max-width: 200px;">${address}</div>`
        });

        marker.addListener("click", () => {
          infoWindow.open(map, marker);
        });

        // Auto-open info window on load
        infoWindow.open(map, marker);

        onLoad?.();
        setLoadError(null);
      } catch (error) {
        console.error("Map loading error:", error);
        if (currentKeyIndex < API_KEYS.length - 1) {
          console.log(`Trying next API key at index: ${currentKeyIndex + 1}`);
          setCurrentKeyIndex(prev => prev + 1);
        } else {
          setLoadError(error as Error);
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
          <div style={{ height, width, backgroundColor: "#f0f0f0", display: "flex", alignItems: "center", justifyContent: "center" }}>
            Loading map...
          </div>
        }
      >
        <div
          ref={setMapElement}
          style={{ height, width }}
          className={className}
          role="region"
          aria-label={`Map showing location: ${address}`}
        />
        {loadError && (
          <div style={{ textAlign: "center", marginTop: "1rem", color: "red" }}>
            Unable to load map. Please try again later.
          </div>
        )}
      </ClientOnlyWithFallback>
    </ErrorBoundary>
  );
}
