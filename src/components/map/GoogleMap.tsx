
"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { MapPin, Navigation } from "lucide-react";
import StaticLocationMap from "./StaticLocationMap";

interface GoogleMapProps {
  address: string;
  className?: string;
  height?: string;
  zoom?: number;
  apiKey?: string;
  showNearbyLandmarks?: boolean;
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
  apiKey,
  showNearbyLandmarks = true
}: GoogleMapProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [mapError, setMapError] = useState(false);
  const [isInfoWindowOpen, setIsInfoWindowOpen] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const encodedAddress = encodeURIComponent(address);
  const googleMapsUrl = `https://maps.google.com/?q=${encodedAddress}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;

  // Log API key status for debugging (without revealing the full key)
  useEffect(() => {
    console.log("Google Maps API Key status:", apiKey ? "Available" : "Missing");
    if (!apiKey) {
      console.error("Google Maps API key is missing or undefined");
      setMapError(true);
    }
  }, [apiKey]);

  // Custom map style that complements the sage green theme - moved to useMemo to avoid dependency issues
  const mapStyles = useMemo(() => [
    {
      "elementType": "geometry",
      "stylers": [{"color": "#f8f8f8"}]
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
      "featureType": "poi.business",
      "elementType": "labels",
      "stylers": [{"visibility": "on"}]
    },
    {
      "featureType": "poi.medical",
      "elementType": "labels",
      "stylers": [{"visibility": "on"}]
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

  // Nearby landmarks to help clients find the office
  const nearbyLandmarks = useMemo(() => [
    {
      name: "Grand Blanc City Hall",
      position: { lat: 42.9277, lng: -83.6306 },
      icon: {
        path: "M15 11V5.83c0-.53-.21-1.04-.59-1.41L12.7 2.71a.996.996 0 0 0-1.41 0l-1.7 1.7C9.21 4.79 9 5.3 9 5.83V7H5c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-6c0-1.1-.9-2-2-2h-4zm-8 8H5v-2h2v2zm0-4H5v-2h2v2zm0-4H5V9h2v2zm6 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2zm6 12h-2v-2h2v2zm0-4h-2v-2h2v2z",
        fillColor: "#4285F4",
        fillOpacity: 0.8,
        strokeWeight: 1,
        strokeColor: "#ffffff",
        scale: 1.2
      }
    },
    {
      name: "Grand Blanc High School",
      position: { lat: 42.9228, lng: -83.6254 },
      icon: {
        path: "M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z",
        fillColor: "#DB4437",
        fillOpacity: 0.8,
        strokeWeight: 1,
        strokeColor: "#ffffff",
        scale: 1.2
      }
    },
    {
      name: "Ascension Genesys Hospital",
      position: { lat: 42.9015, lng: -83.6375 },
      icon: {
        path: "M19 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z",
        fillColor: "#0F9D58",
        fillOpacity: 0.8,
        strokeWeight: 1,
        strokeColor: "#ffffff",
        scale: 1.2
      }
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
            fullscreenControl: true,
            fullscreenControlOptions: {
              position: window.google.maps.ControlPosition.RIGHT_TOP
            },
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
          
          // Create custom SVG marker icon with pulse effect
          const mainMarkerIcon = {
            path: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z",
            fillColor: "#6c9b7d",
            fillOpacity: 1,
            strokeColor: "#ffffff",
            strokeWeight: 2,
            rotation: 0,
            scale: 2.5,
            anchor: new window.google.maps.Point(12, 22),
            labelOrigin: new window.google.maps.Point(12, 12)
          };
          
          // Create marker with custom icon and animation
          const marker = new window.google.maps.Marker({
            map: map,
            position: results[0].geometry.location,
            animation: window.google.maps.Animation.DROP,
            icon: mainMarkerIcon,
            title: "A Healthier You Counseling Center",
            optimized: false // Required for CSS animations
          });
          
          // Add CSS for pulse effect
          const style = document.createElement('style');
          style.textContent = `
            @keyframes map-marker-pulse {
              0% { transform: scale(1); opacity: 1; }
              50% { transform: scale(1.2); opacity: 0.7; }
              100% { transform: scale(1); opacity: 1; }
            }
            .pulsing-marker {
              animation: map-marker-pulse 1.5s ease-in-out infinite;
            }
          `;
          document.head.appendChild(style);
          
          // Apply pulse animation to marker
          setTimeout(() => {
            const markerElement = marker.getIcon ? marker.get('element') : null;
            if (markerElement) {
              markerElement.classList.add('pulsing-marker');
            }
          }, 1000);
          
          // Create custom styled info window with improved layout and positioning
          // Adjusted to ensure full practice name is visible
          const contentString = `
            <div style="padding: 12px; max-width: 300px; font-family: system-ui, -apple-system, sans-serif; position: relative; top: -25px;">
              <div style="margin-bottom: 8px; padding-bottom: 8px; border-bottom: 1px solid #e5e7eb;">
                <h3 style="margin: 0 0 4px; font-size: 14px; color: #4b7b5c; font-weight: 600; line-height: 1.2;">A Healthier You Counseling Center</h3>
                <p style="margin: 0; font-size: 12px; color: #6b7280; font-style: italic;">Kevin B. Stachowiak, MSW, LMSW</p>
              </div>
              <p style="margin: 6px 0; font-size: 12px; color: #374151; line-height: 1.3;">${address}</p>
              <div style="display: flex; align-items: center; margin: 8px 0;">
                <div style="width: 16px; height: 16px; margin-right: 6px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6c9b7d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
                <a href="tel:+18662272708" style="color: #6c9b7d; font-size: 12px; text-decoration: none; font-weight: 500; white-space: nowrap;">(866) 227-2708</a>
              </div>
              <div style="display: flex; gap: 4px; margin-top: 8px;">
                <a href="https://maps.google.com/?q=${encodedAddress}" target="_blank" style="flex: 1; display: inline-block; padding: 5px 6px; background-color: #6c9b7d; color: white; text-decoration: none; border-radius: 4px; font-size: 11px; font-weight: 500; text-align: center; transition: background-color 0.2s; white-space: nowrap;">View on Maps</a>
                <a href="${directionsUrl}" target="_blank" style="flex: 1; display: inline-block; padding: 5px 6px; background-color: #4285F4; color: white; text-decoration: none; border-radius: 4px; font-size: 11px; font-weight: 500; text-align: center; transition: background-color 0.2s; white-space: nowrap;">Get Directions</a>
              </div>
              <div style="margin-top: 8px; font-size: 10px; color: #6b7280;">
                <p style="margin: 2px 0;">Office Hours: Monday-Friday 9:00 AM - 5:00 PM</p>
              </div>
            </div>
          `;
          
          const infoWindow = new window.google.maps.InfoWindow({
            content: contentString,
            maxWidth: 300,
            pixelOffset: new window.google.maps.Size(0, -20),
            ariaLabel: "A Healthier You Counseling Center"
          });
          
          // Open info window when marker is clicked
          marker.addListener("click", () => {
            infoWindow.open(map, marker);
            setIsInfoWindowOpen(true);
          });
          
          // Track when info window is closed
          infoWindow.addListener("closeclick", () => {
            setIsInfoWindowOpen(false);
          });
          
          // Add hover effect to marker
          marker.addListener("mouseover", () => {
            if (!isInfoWindowOpen) {
              marker.setAnimation(window.google.maps.Animation.BOUNCE);
              setTimeout(() => {
                marker.setAnimation(null);
              }, 750);
            }
          });
          
          // Automatically open info window after a short delay
          setTimeout(() => {
            infoWindow.open(map, marker);
            setIsInfoWindowOpen(true);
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
          
          // Add nearby landmarks if enabled
          if (showNearbyLandmarks) {
            nearbyLandmarks.forEach(landmark => {
              const landmarkMarker = new window.google.maps.Marker({
                position: landmark.position,
                map: map,
                title: landmark.name,
                icon: {
                  ...landmark.icon,
                  anchor: new window.google.maps.Point(12, 12),
                  scale: 1.2
                },
                opacity: 0.8,
                zIndex: 1 // Lower than main marker
              });
              
              const landmarkInfoWindow = new window.google.maps.InfoWindow({
                content: `
                  <div style="padding: 8px; max-width: 200px;">
                    <h4 style="margin: 0 0 4px; font-size: 14px;">${landmark.name}</h4>
                    <p style="margin: 0; font-size: 12px; color: #666;">Nearby landmark</p>
                  </div>
                `,
                maxWidth: 200
              });
              
              landmarkMarker.addListener("click", () => {
                landmarkInfoWindow.open(map, landmarkMarker);
              });
            });
          }
          
          // Add a subtle zoom effect when map is clicked
          map.addListener("click", () => {
            const currentZoom = map.getZoom();
            if (currentZoom < 18) {
              map.setZoom(currentZoom + 1);
            } else {
              map.setZoom(15); // Reset to default zoom
            }
          });
          
          // Add traffic layer toggle
          const trafficLayer = new window.google.maps.TrafficLayer();
          
          // Create custom control for traffic toggle
          const trafficControlDiv = document.createElement('div');
          trafficControlDiv.className = 'custom-map-control';
          trafficControlDiv.style.backgroundColor = '#fff';
          trafficControlDiv.style.border = '2px solid #fff';
          trafficControlDiv.style.borderRadius = '3px';
          trafficControlDiv.style.boxShadow = '0 2px 6px rgba(0,0,0,.3)';
          trafficControlDiv.style.cursor = 'pointer';
          trafficControlDiv.style.marginBottom = '22px';
          trafficControlDiv.style.marginRight = '10px';
          trafficControlDiv.style.textAlign = 'center';
          trafficControlDiv.title = 'Click to toggle traffic';
          
          const trafficControlUI = document.createElement('div');
          trafficControlUI.style.color = '#6c9b7d';
          trafficControlUI.style.fontFamily = 'Roboto,Arial,sans-serif';
          trafficControlUI.style.fontSize = '12px';
          trafficControlUI.style.lineHeight = '20px';
          trafficControlUI.style.paddingLeft = '5px';
          trafficControlUI.style.paddingRight = '5px';
          trafficControlUI.innerHTML = 'Traffic';
          trafficControlDiv.appendChild(trafficControlUI);
          
          let trafficEnabled = false;
          trafficControlDiv.addEventListener('click', () => {
            if (trafficEnabled) {
              trafficLayer.setMap(null);
              trafficControlUI.style.color = '#6c9b7d';
            } else {
              trafficLayer.setMap(map);
              trafficControlUI.style.color = '#4285F4';
            }
            trafficEnabled = !trafficEnabled;
          });
          
          // Add the control to the map
          map.controls[window.google.maps.ControlPosition.TOP_RIGHT].push(trafficControlDiv);
          
        } else {
          console.log("Geocoding failed with status:", status);
          setMapError(true);
        }
      });
    } catch (error) {
      console.error("Error initializing map:", error);
      setMapError(true);
    }
  }, [address, zoom, mapStyles, encodedAddress, directionsUrl, nearbyLandmarks, showNearbyLandmarks, isInfoWindowOpen]);

  useEffect(() => {
    // Only run on client side
    if (typeof window === "undefined") return;

    // Check if Google Maps API is already loaded
    if (window.google && window.google.maps) {
      console.log("Google Maps API already loaded");
      initializeMap();
      setIsLoaded(true);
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
  }, [apiKey, initializeMap]);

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
      <div className="absolute bottom-3 right-3 flex gap-2">
        <a 
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white px-3 py-1.5 rounded-full text-xs font-medium text-blue-600 shadow-sm border border-gray-200 hover:bg-blue-50 transition-all duration-300 hover:shadow-md transform hover:-translate-y-0.5 flex items-center"
          aria-label="Get directions to A Healthier You Counseling Center"
        >
          <Navigation className="h-3 w-3 mr-1.5" /> 
          <span>Directions</span>
        </a>
        <a 
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white px-3 py-1.5 rounded-full text-xs font-medium text-sage-700 shadow-sm border border-sage-200 hover:bg-sage-50 transition-all duration-300 hover:shadow-md transform hover:-translate-y-0.5 flex items-center"
          aria-label="View A Healthier You Counseling Center on Google Maps"
        >
          <MapPin className="h-3 w-3 mr-1.5" /> 
          <span>View Larger Map</span>
        </a>
      </div>
    </div>
  );
}
