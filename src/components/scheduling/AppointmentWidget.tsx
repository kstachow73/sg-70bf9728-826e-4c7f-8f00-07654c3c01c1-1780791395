
import { Button } from "@/components/ui/button";
import ClientOnlyWithFallback from "@/components/ClientOnlyWithFallback";
import Link from "next/link";

export default function AppointmentWidget() {
  return (
    <ClientOnlyWithFallback
      fallback={
        <div className="h-12 bg-amber-100 rounded flex items-center justify-center">
          <span className="text-amber-800">Loading appointment scheduler...</span>
        </div>
      }
    >
      <div className="flex flex-col items-center">
        <a 
          href="https://monarch.health/therapist/kevin-stachowiak-grand-blanc-mi" 
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block"
        >
          <Button className="bg-amber-600 hover:bg-amber-700 text-white">
            Schedule Appointment
          </Button>
        </a>
      </div>
    </ClientOnlyWithFallback>
  );
}
