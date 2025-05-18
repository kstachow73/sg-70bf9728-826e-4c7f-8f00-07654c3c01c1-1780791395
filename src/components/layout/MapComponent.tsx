
"use client";

import { useState, useEffect } from "react";
import { MapPin } from "lucide-react";
import ClientOnly from "@/components/ClientOnly";

export default function MapComponent() {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [isMapVisible, setIsMapVisible] = useState(false);

  // Use Intersection Observer to lazy load the map only when it's about to come into view
  useEffect(() => {
    if (!mapLoaded) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setIsMapVisible(true);
            observer.disconnect();
          }
        },
        { rootMargin: "200px" } // Load the map when it's 200px from entering the viewport
      );

      const mapContainer = document.getElementById("map-container");
      if (mapContainer) {
        observer.observe(mapContainer);
      }

      return () => {
        if (mapContainer) {
          observer.unobserve(mapContainer);
        }
      };
    }
  }, [mapLoaded]);

  return (
    <div 
      id="map-container"
      className="w-full h-64 md:h-80 rounded-lg overflow-hidden bg-gray-800 flex items-center justify-center"
    >
      <ClientOnly fallback={
        <div className="text-center p-4">
          <MapPin className="h-10 w-10 text-amber-400 mx-auto mb-2" />
          <p className="text-white">Map loading...</p>
          <p className="text-sm text-gray-400 mt-1">10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439</p>
        </div>
      }>
        {isMapVisible ? (
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2918.8005467953257!2d-83.63118812346546!3d42.92756270261753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88234f2a93277877%3A0x7f3c6a8818e83479!2s10751%20S%20Saginaw%20St%2C%20Grand%20Blanc%2C%20MI%2048439!5e0!3m2!1sen!2sus!4v1716068293028!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="A Healthier You Counseling Center Location"
            className="rounded-lg"
            onLoad={() => setMapLoaded(true)}
          />
        ) : (
          <div className="text-center p-4">
            <MapPin className="h-10 w-10 text-amber-400 mx-auto mb-2" />
            <p className="text-white">Map loading...</p>
            <p className="text-sm text-gray-400 mt-1">10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439</p>
          </div>
        )}
      </ClientOnly>
    </div>
  );
}
