
"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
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

  // Log API key status for debugging (without revealing the key)
  useEffect(() => {
    console.log("Google Maps API Key status:", apiKey ? "Available" : "Missing");
  }, [apiKey]);

  // Custom map style that complements the sage green theme - moved to useMemo to avoid dependency issues
  const mapStyles = useMemo(() => [
    {
      "elementType": "geometry",
      "stylers": [{"color": "#f5f5f5"}]
    },
    {
      "elementType": "labels.icon",
      "stylers": [{"visibility": "off"}]
    },
    {
      "elementType": "labels.text.fill",
      "stylers": [{"color": "#616161"}]
    },
    {
      "elementType": "labels.text.stroke",
      "stylers": [{"color": "#f5f5f5"}]
    },
    {
      "featureType": "administrative.land_parcel",
      "elementType": "labels.text.fill",
      "stylers": [{"color": "#bdbdbd"}]
    },
    {
      "featureType": "administrative",
      "elementType": "geometry.stroke",
      "stylers": [{"color": "#6c9b7d"}]
    },
    {
      "featureType": "administrative",
      "elementType": "labels.text.fill",
      "stylers": [{"color": "#6c9b7d"}]
    },
    {
      "featureType": "poi",
      "elementType": "geometry",
      "stylers": [{"color": "#eeeeee"}]
    },
    {
      "featureType": "poi",
      "elementType": "labels.text.fill",
      "stylers": [{"color": "#757575"}]
    },
    {
      "featureType": "poi.park",
      "elementType": "geometry",
      "stylers": [{"color": "#e5f0e7"}]
    },
    {
      "featureType": "poi.park",
      "elementType": "labels.text.fill",
      "stylers": [{"color": "#6c9b7d"}]
    },
    {
      "featureType": "road",
      "elementType": "geometry",
      "stylers": [{"color": "#ffffff"}]
    },
    {
      "featureType": "road.arterial",
      "elementType": "labels.text.fill",
      "stylers": [{"color": "#757575"}]
    },
    {
      "featureType": "road.highway",
      "elementType": "geometry",
      "stylers": [{"color": "#dadada"}]
    },
    {
      "featureType": "road.highway",
      "elementType": "labels.text.fill",
      "stylers": [{"color": "#616161"}]
    },
    {
      "featureType": "road.local",
      "elementType": "labels.text.fill",
      "stylers": [{"color": "#9e9e9e"}]
    },
    {
      "featureType": "transit.line",
      "elementType": "geometry",
      "stylers": [{"color": "#e5e5e5"}]
    },
    {
      "featureType": "transit.station",
      "elementType": "geometry",
      "stylers": [{"color": "#eeeeee"}]
    },
    {
      "featureType": "water",
      "elementType": "geometry",
      "stylers": [{"color": "#c5e3ec"}]
    },
    {
      "featureType": "water",
      "elementType": "labels.text.fill",
      "stylers": [{"color": "#9e9e9e"}]
    }
  ], []);

  // Memoize the initializeMap function to avoid dependency issues
  const initializeMap = useCallback(() => {
    if (!mapRef.current || !window.google || !window.google.maps) {
      console.log("Map initialization failed: Google Maps not available");
      setMapError(true);
      return;
    }

    try {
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
            gestureHandling: "cooperative",
            disableDefaultUI: false,
            mapTypeId: window.google.maps.MapTypeId.ROADMAP
          };
          
          const map = new window.google.maps.Map(mapRef.current, mapOptions);
          
          // Create custom SVG marker icon
          const svgMarker = {
            path: "M12 0C7.31 0 3.5 3.81 3.5 8.5c0 5.11 7.05 13.11 8.5 13.5 1.45-.39 8.5-8.39 8.5-13.5C20.5 3.81 16.69 0 12 0zm0 11.75c-1.79 0-3.25-1.46-3.25-3.25S10.21 5.25 12 5.25s3.25 1.46 3.25 3.25-1.46 3.25-3.25 3.25z",
            fillColor: "#6c9b7d",
            fillOpacity: 1,
            strokeColor: "#ffffff",
            strokeWeight: 2,
            rotation: 0,
            scale: 2,
            anchor: new window.google.maps.Point(12, 22),
            labelOrigin: new window.google.maps.Point(12, 12)
          };
          
          // Create marker with custom icon and animation
          const marker = new window.google.maps.Marker({
            map: map,
            position: results[0].geometry.location,
            animation: window.google.maps.Animation.DROP,
            icon: svgMarker,
            title: "A Healthier You Counseling Center"
          });
          
          // Create custom styled info window
          const contentString = `
            <div style="padding: 12px; max-width: 280px; font-family: system-ui, -apple-system, sans-serif;">
              <div style="margin-bottom: 8px; padding-bottom: 8px; border-bottom: 1px solid #e5e7eb;">
                <h3 style="margin: 0 0 4px; font-size: 16px; color: #4b7b5c; font-weight: 600;">A Healthier You Counseling Center</h3>
                <p style="margin: 0; font-size: 13px; color: #6b7280; font-style: italic;">Kevin B. Stachowiak, MSW, LMSW</p>
              </div>
              <p style="margin: 8px 0; font-size: 14px; color: #374151; line-height: 1.4;">${address}</p>
              <div style="display: flex; align-items: center; margin: 8px 0;">
                <div style="width: 18px; height: 18px; margin-right: 8px; display: flex; align-items: center; justify-content: center;">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6c9b7d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
                <a href="tel:+18662272708" style="color: #6c9b7d; font-size: 14px; text-decoration: none; font-weight: 500;">(866) 227-2708</a>
              </div>
              <div style="margin-top: 12px;">
                <a href="https://maps.google.com/?q=${encodedAddress}" target="_blank" style="display: inline-block; padding: 6px 12px; background-color: #6c9b7d; color: white; text-decoration: none; border-radius: 4px; font-size: 13px; font-weight: 500; transition: background-color 0.2s;">Get Directions</a>
              </div>
            </div>
          `;
          
          const infoWindow = new window.google.maps.InfoWindow({
            content: contentString,
            maxWidth: 320,
            ariaLabel: "A Healthier You Counseling Center"
          });
          
          // Open info window when marker is clicked
          marker.addListener("click", () => {
            infoWindow.open(map, marker);
          });
          
          // Add hover effect to marker
          marker.addListener("mouseover", () => {
            marker.setAnimation(window.google.maps.Animation.BOUNCE);
            setTimeout(() => {
              marker.setAnimation(null);
            }, 750);
          });
          
          // Automatically open info window after a short delay
          setTimeout(() => {
            infoWindow.open(map, marker);
          }, 1000);
          
          // Add a subtle bounce effect to the marker on load
          setTimeout(() => {
            if (marker) {
              marker.setAnimation(window.google.maps.Animation.BOUNCE);
              setTimeout(() => {
                marker.setAnimation(null);
              }, 1500);
            }
          }, 500);
          
          // Add a subtle zoom effect when map is clicked
          map.addListener("click", () => {
            const currentZoom = map.getZoom();
            if (currentZoom < 18) {
              map.setZoom(currentZoom + 1);
            } else {
              map.setZoom(15); // Reset to default zoom
            }
          });
          
        } else {
          console.log("Geocoding failed with status:", status);
          setMapError(true);
        }
      });
    } catch (error) {
      console.error("Error initializing map:", error);
      setMapError(true);
    }
  }, [address, zoom, mapStyles, encodedAddress]);

  useEffect(() => {
    // Only run on client side
    if (typeof window === "undefined") return;

    // Check if Google Maps API is already loaded
    if (window.google && window.google.maps) {
      console.log("Google Maps API already loaded");
      initializeMap();
      return;
    }

    if (!apiKey) {
      console.error("Google Maps API key is missing");
      setMapError(true);
      return;
    }

    try {
      // Load Google Maps API
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&callback=initGoogleMap`;
      script.async = true;
      script.defer = true;
      script.onerror = (e) => {
        console.error("Error loading Google Maps API script:", e);
        setMapError(true);
      };

      // Define the callback function
      window.initGoogleMap = () => {
        console.log("Google Maps API loaded successfully");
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
    } catch (error) {
      console.error("Error setting up Google Maps:", error);
      setMapError(true);
    }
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
