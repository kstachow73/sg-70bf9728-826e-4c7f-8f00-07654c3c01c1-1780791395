
import React from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import analytics from "@/lib/analytics";

export default function AppointmentWidget() {
  const handleAppointmentClick = () => {
    // Track appointment button click
    analytics.event({
      category: "Conversion",
      action: "Appointment Button Click",
      label: "Header"
    });
    
    window.open("https://ahealthieryoucounselingcenter.clientsecure.me", "_blank");
  };
  
  return (
    <Button 
      className="bg-amber-600 hover:bg-amber-700 text-white h-11 min-w-[180px] flex items-center justify-center gap-2"
      onClick={handleAppointmentClick}
      aria-label="Request an appointment"
    >
      <Calendar className="h-4 w-4" />
      <span>Request Appointment</span>
    </Button>
  );
}
