
"use client";

import { useEffect, useState } from "react";
import { Loader } from "@googlemaps/js-api-loader";
import { ClientOnlyWithFallback } from "@/components/ClientOnlyWithFallback";
import { ErrorBoundary } from "@/components/ErrorBoundary";

interface ClientSideGoogleMapProps {
  address: string;
  height?: string;
  width?: string;
  zoom?: number;
  onLoad?: () => void;
  onError?: (error: Error) => void;
}

const BACKUP_API_KEYS = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEYS?.split(",") || [];

export default function ClientSideGoogleMap({
  address,
  height = "400px",
  width = "100%",
  zoom = 15,
  onLoad,
  onError
}: ClientSideGoogleMapProps) {
  const [mapElement, setMapElement] = useState<HTMLDivElement | null>(null);
  const [currentKeyIndex, setCurrentKeyIndex] = useState(0);
  const [loadError, setLoadError] = useState<Error | null>(null);

  useEffect(() => {
    if (!mapElement || currentKeyIndex >= BACKUP_API_KEYS.length) return;

    const initializeMap = async () => {
      try {
        const loader = new Loader({
          apiKey: BACKUP_API_KEYS[currentKeyIndex],
          version: "weekly"
        });

        const google = await loader.load();
        const geocoder = new google.maps.Geocoder();

        const geocodeResult = await new Promise((resolve, reject) => {
          geocoder.geocode({ address }, (results, status) => {
            if (status === "OK" && results?.[0]) {
              resolve(results[0].geometry.location);
            } else {
              reject(new Error(`Geocoding failed: ${status}`));
            }
          });
        });

        const map = new google.maps.Map(mapElement, {
          center: geocodeResult as google.maps.LatLng,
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

        new google.maps.Marker({
          position: geocodeResult as google.maps.LatLng,
          map,
          title: address
        });

        onLoad?.();
        setLoadError(null);
      } catch (error) {
        if (currentKeyIndex < BACKUP_API_KEYS.length - 1) {
          setCurrentKeyIndex(prev => prev + 1);
        } else {
          setLoadError(error as Error);
          onError?.(error as Error);
        }
      }
    };

    initializeMap();
  }, [mapElement, address, zoom, currentKeyIndex, onLoad, onError]);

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
