
"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

export default function AppointmentWidget() {
  const handleAppointmentClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // Prevent opening external URL in demo environment
    // In a real production environment, this would open the scheduling system
    
    // Track event if we're in the browser
    if (typeof window !== "undefined") {
      // Import analytics dynamically to avoid SSR issues
      import("@/lib/analytics").then(({ trackEvent }) => {
        trackEvent("Appointment Button Click", {
          category: "Conversion",
          action: "Appointment Button Click",
          label: "Header"
        });
      });
    }
  };

  return (
    <Button 
      onClick={handleAppointmentClick}
      className="bg-amber-500 hover:bg-amber-600 text-white h-11"
    >
      <Calendar className="mr-2 h-4 w-4" />
      Schedule Appointment
    </Button>
  );
}
