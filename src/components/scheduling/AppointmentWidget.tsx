
import React from "react";
import { Button } from "@/components/ui/button";

export default function AppointmentWidget() {
  return (
    <Button 
      className="bg-amber-600 hover:bg-amber-700 text-white h-11 min-w-[180px]"
      onClick={() => window.open("https://ahealthieryoucounselingcenter.clientsecure.me", "_blank")}
    >
      Request Appointment
    </Button>
  );
}
