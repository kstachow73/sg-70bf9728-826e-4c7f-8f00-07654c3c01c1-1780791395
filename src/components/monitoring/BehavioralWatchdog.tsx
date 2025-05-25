
import { useEffect } from "react";

interface BehavioralWatchdogProps {
  protectedFiles: string[];
  onViolation?: (file: string, action: string) => void;
}

export default function BehavioralWatchdog({ 
  protectedFiles, 
  onViolation 
}: BehavioralWatchdogProps) {
  useEffect(() => {
    // Monitor for hydration errors
    const handleError = (event: ErrorEvent) => {
      if (event.message.includes("hydration") || event.message.includes("SSR")) {
        console.warn("Hydration error detected:", event.message);
        if (onViolation) {
          onViolation("hydration", "error");
        }
      }
    };

    // Monitor for unhandled promise rejections
    const handleRejection = (event: PromiseRejectionEvent) => {
      console.warn("Unhandled promise rejection:", event.reason);
      if (onViolation) {
        onViolation("promise", "rejection");
      }
    };

    window.addEventListener("error", handleError);
    window.addEventListener("unhandledrejection", handleRejection);

    return () => {
      window.removeEventListener("error", handleError);
      window.removeEventListener("unhandledrejection", handleRejection);
    };
  }, [onViolation]);

  useEffect(() => {
    // Log protected files for monitoring
    console.log("Behavioral Watchdog Active - Protected Files:", protectedFiles);
  }, [protectedFiles]);

  return null;
}
