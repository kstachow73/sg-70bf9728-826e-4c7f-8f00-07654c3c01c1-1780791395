
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Video, MapPin } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import ClientOnlyWithFallback from "@/components/ClientOnlyWithFallback";

interface EnhancedAppointmentWidgetProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  showIcon?: boolean;
  showOptions?: boolean;
  className?: string;
  trackingCategory?: string;
  trackingAction?: string;
  trackingLabel?: string;
}

export default function EnhancedAppointmentWidget({
  title = "Ready to Get Started?",
  subtitle = "Schedule your initial consultation today.",
  buttonText = "Schedule Appointment",
  showIcon = true,
  showOptions = true,
  className = "",
  trackingCategory = "Scheduling",
  trackingAction = "Click",
  trackingLabel = "Enhanced Appointment Widget"
}: EnhancedAppointmentWidgetProps) {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current && 
        buttonRef.current && 
        !dropdownRef.current.contains(event.target as Node) && 
        !buttonRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleButtonClick = () => {
    if (showOptions) {
      setShowDropdown(!showDropdown);
    } else {
      handleOptionClick("online");
    }
  };

  const handleOptionClick = (option: string) => {
    let url = "";
    let action = "";
    
    switch (option) {
      case "online":
        url = "https://ahealthieryoucounselingcenter.clientsecure.me";
        action = "Online Scheduling";
        break;
      case "telehealth":
        url = "https://ahealthieryoucounselingcenter.clientsecure.me?service=telehealth";
        action = "Telehealth Appointment";
        break;
      case "inperson":
        url = "https://ahealthieryoucounselingcenter.clientsecure.me?service=inperson";
        action = "In-Person Appointment";
        break;
      default:
        url = "https://ahealthieryoucounselingcenter.clientsecure.me";
        action = "Online Scheduling";
    }
    
    // Track the event
    trackEvent({
      category: trackingCategory,
      action: action,
      label: trackingLabel
    });
    
    // Open the scheduling URL
    window.open(url, "_blank");
    
    // Close the dropdown
    setShowDropdown(false);
  };

  return (
    <ClientOnlyWithFallback>
      <div className={`enhanced-appointment-widget ${className}`}>
        {title && <h3 className="text-xl font-semibold mb-2">{title}</h3>}
        {subtitle && <p className="text-sage-600 mb-4">{subtitle}</p>}
        
        <div className="relative">
          <Button
            ref={buttonRef}
            onClick={handleButtonClick}
            className="bg-sage-600 hover:bg-sage-700 text-white w-full md:w-auto"
          >
            {showIcon && <Calendar className="mr-2 h-4 w-4" />}
            {buttonText}
          </Button>
          
          {showOptions && showDropdown && (
            <div 
              ref={dropdownRef}
              className="absolute z-10 mt-2 w-full md:w-64 bg-white rounded-md shadow-lg border border-sage-200 overflow-hidden"
            >
              <div className="py-1">
                <button
                  onClick={() => handleOptionClick("online")}
                  className="flex items-center w-full px-4 py-3 text-left text-sm hover:bg-sage-50"
                >
                  <Calendar className="mr-3 h-5 w-5 text-sage-600" />
                  <div>
                    <div className="font-medium">Online Scheduling</div>
                    <div className="text-sage-500 text-xs">View all available appointments</div>
                  </div>
                </button>
                
                <button
                  onClick={() => handleOptionClick("telehealth")}
                  className="flex items-center w-full px-4 py-3 text-left text-sm hover:bg-sage-50"
                >
                  <Video className="mr-3 h-5 w-5 text-sage-600" />
                  <div>
                    <div className="font-medium">Telehealth Session</div>
                    <div className="text-sage-500 text-xs">Virtual therapy from anywhere in Michigan</div>
                  </div>
                </button>
                
                <button
                  onClick={() => handleOptionClick("inperson")}
                  className="flex items-center w-full px-4 py-3 text-left text-sm hover:bg-sage-50"
                >
                  <MapPin className="mr-3 h-5 w-5 text-sage-600" />
                  <div>
                    <div className="font-medium">In-Person Session</div>
                    <div className="text-sage-500 text-xs">At our Grand Blanc office</div>
                  </div>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </ClientOnlyWithFallback>
  );
}
