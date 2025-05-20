import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import ClientOnly from "@/components/ClientOnly";

// Add Calendly type definition
declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
        prefill?: any;
        utm?: any;
        hideEventTypeDetails?: boolean;
        hideGdprBanner?: boolean;
        backgroundColor?: string;
        textColor?: string;
        primaryColor?: string;
      }) => void;
    };
  }
}

interface CalendlyEmbedProps {
  url: string;
  text?: string;
  buttonText?: string;
  prefill?: {
    name?: string;
    email?: string;
    customAnswers?: Record<string, string>;
  };
  utm?: {
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
  };
  hideEventTypeDetails?: boolean;
  hideGdprBanner?: boolean;
  primaryColor?: string;
  textColor?: string;
  backgroundColor?: string;
  className?: string;
  buttonVariant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  buttonClassName?: string;
  height?: string;
}

export default function CalendlyEmbed({
  url,
  text,
  buttonText = "Schedule Appointment",
  prefill,
  utm,
  hideEventTypeDetails = false,
  hideGdprBanner = false,
  primaryColor = "#F59E0B",
  textColor = "#4B5563",
  backgroundColor = "#FFFFFF",
  className = "",
  buttonVariant = "default",
  buttonClassName = "",
  height = "630px"
}: CalendlyEmbedProps) {
  const embedRef = useRef<HTMLDivElement>(null);
  const [showEmbed, setShowEmbed] = useState(false);

  useEffect(() => {
    if (!showEmbed) return;

    // Load Calendly script
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    // Initialize Calendly when script is loaded
    script.onload = () => {
      if (window.Calendly && embedRef.current) {
        window.Calendly.initInlineWidget({
          url,
          parentElement: embedRef.current,
          prefill,
          utm,
          hideEventTypeDetails,
          hideGdprBanner,
          backgroundColor,
          textColor,
          primaryColor
        });
      }
    };

    return () => {
      // Only remove the script if it exists in the document
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [
    url, 
    showEmbed, 
    prefill, 
    utm, 
    hideEventTypeDetails, 
    hideGdprBanner, 
    backgroundColor, 
    textColor, 
    primaryColor
  ]);

  return (
    <ClientOnly>
      <div className={className}>
        {text && <p className="mb-4 text-gray-600">{text}</p>}
        
        {!showEmbed ? (
          <Button 
            variant={buttonVariant}
            className={`${buttonClassName} ${buttonVariant === "default" ? "bg-amber-500 hover:bg-amber-600" : ""}`}
            onClick={() => setShowEmbed(true)}
          >
            {buttonText}
          </Button>
        ) : (
          <div 
            ref={embedRef} 
            className="calendly-inline-widget" 
            style={{ minWidth: "320px", height }}
          />
        )}
      </div>
    </ClientOnly>
  );
}
