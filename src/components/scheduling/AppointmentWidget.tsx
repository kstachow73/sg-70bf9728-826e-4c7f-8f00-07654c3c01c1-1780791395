
import { Button } from "@/components/ui/button";
import ClientOnlyWithFallback from "@/components/ClientOnlyWithFallback";
import { Calendar } from "lucide-react";

export default function AppointmentWidget() {
  const handleScheduleClick = () => {
    if (typeof window !== "undefined") {
      window.open("https://ahealthieryoucounselingcenter.clientsecure.me", "_blank", "noopener,noreferrer");
    }
  };

  return (
    <ClientOnlyWithFallback
      fallback={
        <div className="h-12 bg-sage-100 rounded flex items-center justify-center">
          <span className="text-sage-800">Loading appointment scheduler...</span>
        </div>
      }
    >
      <div className="flex flex-col items-center">
        <Button 
          className="bg-sage-600 hover:bg-sage-700 text-white"
          onClick={handleScheduleClick}
        >
          <Calendar className="mr-2 h-4 w-4" />
          Schedule Appointment
        </Button>
      </div>
    </ClientOnlyWithFallback>
  );
}
