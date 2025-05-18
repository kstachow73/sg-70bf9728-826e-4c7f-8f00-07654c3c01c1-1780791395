
import React from "react";
import { Shield } from "lucide-react";

interface HIPAADisclaimerProps {
  setState: Function;
  actionProvider: any;
}

const HIPAADisclaimer: React.FC<HIPAADisclaimerProps> = () => {
  return (
    <div className="hipaa-disclaimer-widget">
      <div className="bg-blue-50 border border-blue-200 rounded-md p-3 mt-2 mb-2">
        <div className="flex items-start">
          <Shield className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm text-blue-700 font-medium mb-1">
              HIPAA & Privacy Notice
            </p>
            <p className="text-xs text-blue-600">
              This chatbot is for general information only. For confidential discussions about your health, please schedule an appointment or call our office directly. Your privacy is important to us.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HIPAADisclaimer;
