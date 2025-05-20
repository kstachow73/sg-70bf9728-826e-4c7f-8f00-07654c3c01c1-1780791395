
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

  // Custom map style that complements the sage green theme
  const mapStyles = [
    {
      "featureType": "administrative",
      "elementType": "labels.text.fill",
      "stylers": [{"color": "#6c9b7d"}]
    },
    {
      "featureType": "landscape",
      "elementType": "all",
      "stylers": [{"color": "#f2f2f2"}]
    },
    {
      "featureType": "poi",
      "elementType": "all",
      "stylers": [{"visibility": "off"}]
    },
    {
      "featureType": "poi.park",
      "elementType": "all",
      "stylers": [{"visibility": "on"}, {"color": "#d4e8d9"}]
    },
    {
      "featureType": "road",
      "elementType": "all",
      "stylers": [{"saturation": -100}, {"lightness": 45}]
    },
    {
      "featureType": "road.highway",
      "elementType": "all",
      "stylers": [{"visibility": "simplified"}]
    },
    {
      "featureType": "road.arterial",
      "elementType": "labels.icon",
      "stylers": [{"visibility": "off"}]
    },
    {
      "featureType": "transit",
      "elementType": "all",
      "stylers": [{"visibility": "simplified"}]
    },
    {
      "featureType": "water",
      "elementType": "all",
      "stylers": [{"color": "#c5e3ec"}, {"visibility": "on"}]
    }
  ];

  // Memoize the initializeMap function to avoid dependency issues
  const initializeMap = useCallback(() => {
    if (!mapRef.current || !window.google || !window.google.maps) return;

    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ address }, (results: any, status: string) => {
      if (status === "OK" && results && results[0]) {
        // Create map with custom styling
        const mapOptions = {
          center: results[0].geometry.location,
          zoom: zoom,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
          zoomControl: true,
          zoomControlOptions: {
            position: window.google.maps.ControlPosition.RIGHT_BOTTOM
          },
          styles: mapStyles,
          scrollwheel: false,
          gestureHandling: "cooperative"
        };
        
        const map = new window.google.maps.Map(mapRef.current, mapOptions);
        
        // Create custom marker with animation
        const marker = new window.google.maps.Marker({
          map: map,
          position: results[0].geometry.location,
          animation: window.google.maps.Animation.DROP,
          icon: {
            path: window.google.maps.SymbolPath.CIRCLE,
            fillColor: "#6c9b7d",
            fillOpacity: 1,
            strokeColor: "#ffffff",
            strokeWeight: 2,
            scale: 10
          }
        });
        
        // Create info window with practice details
        const contentString = `
          <div style="padding: 8px; max-width: 200px; font-family: system-ui, sans-serif;">
            <h3 style="margin: 0 0 8px; font-size: 16px; color: #4b7b5c; font-weight: 600;">A Healthier You Counseling Center</h3>
            <p style="margin: 0 0 8px; font-size: 14px; color: #333;">${address}</p>
            <a href="tel:+18662272708" style="color: #6c9b7d; font-size: 14px; text-decoration: none; font-weight: 500;">(866) 227-2708</a>
          </div>
        `;
        
        const infoWindow = new window.google.maps.InfoWindow({
          content: contentString
        });
        
        // Open info window when marker is clicked
        marker.addListener("click", () => {
          infoWindow.open(map, marker);
        });
        
        // Automatically open info window after a short delay
        setTimeout(() => {
          infoWindow.open(map, marker);
        }, 1000);
        
        // Add a subtle bounce effect to the marker
        setTimeout(() => {
          if (marker) {
            marker.setAnimation(window.google.maps.Animation.BOUNCE);
            setTimeout(() => {
              marker.setAnimation(null);
            }, 1500);
          }
        }, 500);
        
      } else {
        setMapError(true);
      }
    });
  }, [address, zoom, mapStyles]);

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
    <div className={`relative rounded-lg overflow-hidden shadow-md border border-sage-200 hover:shadow-lg transition-shadow duration-300 ${className}`}>
      <div ref={mapRef} style={{ height }} className="w-full"></div>
      <a 
        href={googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-3 right-3 bg-white px-3 py-1.5 rounded-full text-xs font-medium text-sage-700 shadow-sm border border-sage-200 hover:bg-sage-50 transition-all duration-300 hover:shadow-md transform hover:-translate-y-0.5 flex items-center"
      >
        <MapPin className="h-3 w-3 mr-1.5" /> 
        <span>Get Directions</span>
      </a>
    </div>
  );
}
