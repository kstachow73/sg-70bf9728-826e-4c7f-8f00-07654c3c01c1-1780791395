
"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import dynamic from "next/dynamic";

// Dynamically import analytics to prevent SSR issues
const loadAnalytics = async () => {
  const analytics = await import("@/lib/analytics").then(mod => mod.default);
  return analytics;
};

export default function AppointmentWidget() {
  const handleAppointmentClick = async () => {
    // Track appointment button click
    const analytics = await loadAnalytics();
    analytics.trackEvent("Appointment Button Click", {
      category: "Conversion",
      action: "Appointment Button Click",
      label: "Header"
    });
    
    // Open scheduling system
    window.open("https://portal.monarchtherapy.com/", "_blank");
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
