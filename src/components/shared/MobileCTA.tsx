
import { Button } from "@/components/ui/button";
import { Phone, Calendar } from "lucide-react";
import { useState } from "react";

export default function MobileCTA() {
  const [showOptions, setShowOptions] = useState(false);

  const handleScheduleClick = () => {
    if (typeof window !== "undefined") {
      window.open("https://ahealthieryoucounselingcenter.clientsecure.me", "_blank", "noopener,noreferrer");
    }
    setShowOptions(false);
  };

  const handlePhoneClick = () => {
    if (typeof window !== "undefined") {
      window.location.href = "tel:+18662272708";
    }
    setShowOptions(false);
  };

  return (
    <div className="md:hidden fixed bottom-4 right-4 z-30">
      {showOptions && (
        <div className="mb-4 space-y-2">
          <Button 
            className="bg-sage-600 hover:bg-sage-700 text-white shadow-lg rounded-full h-12 w-12 flex items-center justify-center"
            onClick={handleScheduleClick}
            aria-label="Schedule an appointment"
          >
            <Calendar className="h-5 w-5" />
          </Button>
          <Button 
            className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg rounded-full h-12 w-12 flex items-center justify-center"
            onClick={handlePhoneClick}
            aria-label="Call us now"
          >
            <Phone className="h-5 w-5" />
          </Button>
        </div>
      )}
      
      <Button 
        className="bg-sage-600 hover:bg-sage-700 text-white shadow-lg rounded-full h-14 w-14 flex items-center justify-center"
        onClick={() => setShowOptions(!showOptions)}
        aria-label={showOptions ? "Close options" : "Contact options"}
      >
        {showOptions ? (
          <span className="text-xl">×</span>
        ) : (
          <Phone className="h-6 w-6" />
        )}
      </Button>
    </div>
  );
}
