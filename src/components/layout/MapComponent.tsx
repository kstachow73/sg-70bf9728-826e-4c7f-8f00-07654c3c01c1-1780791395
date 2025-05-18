
import React, { useEffect, useRef } from "react";
import { Loader } from "@googlemaps/js-api-loader";

interface MapComponentProps {
  apiKey?: string; // Make apiKey optional as it's coming from env
  className?: string;
}

const MapComponent: React.FC<MapComponentProps> = ({ apiKey, className }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const internalApiKey = apiKey || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  useEffect(() => {
    if (!internalApiKey) {
      console.error("Google Maps API key is missing.");
      if (mapRef.current) {
        mapRef.current.innerHTML = "<p style='text-align:center; padding: 20px; color: red;'>Map cannot be loaded. API key is missing.</p>";
      }
      return;
    }

    const loader = new Loader({
      apiKey: internalApiKey,
      version: "weekly",
    });

    loader.load().then(async () => {
      const { Map } = await google.maps.importLibrary("maps") as google.maps.MapsLibrary;
      const { AdvancedMarkerElement } = await google.maps.importLibrary("marker") as google.maps.MarkerLibrary;


      const position = { lat: 42.927563, lng: -83.628977 }; // Coordinates for Grand Blanc, MI

      if (mapRef.current) {
        const map = new Map(mapRef.current, {
          center: position,
          zoom: 15,
          mapId: "AHYCC_MAP_ID", // Replace with your Map ID if you have one
          disableDefaultUI: true,
          zoomControl: true,
          streetViewControl: false,
          mapTypeControl: false,
          fullscreenControl: false,
        });

        new AdvancedMarkerElement({
          map: map,
          position: position,
          title: "A Healthier You Counseling Center",
        });
      }
    }).catch(e => {
      console.error("Error loading Google Maps:", e);
      if (mapRef.current) {
        mapRef.current.innerHTML = "<p style='text-align:center; padding: 20px; color: orange;'>Error loading map.</p>";
      }
    });
  }, [internalApiKey]);

  return <div ref={mapRef} className={`w-full h-full ${className || ""}`} />;
};

export default MapComponent;
