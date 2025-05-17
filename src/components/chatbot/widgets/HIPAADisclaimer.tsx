
import React from "react";
import { AlertTriangle } from "lucide-react";

const HIPAADisclaimer = () => {
  return (
    <div className="hipaa-disclaimer-container p-3 bg-amber-50 border border-amber-200 rounded-md mt-2 mb-2">
      <div className="flex items-start">
        <AlertTriangle size={16} className="text-amber-600 mr-2 mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm text-gray-700 mb-1">
            <strong>Important:</strong> This chatbot assistant is for general information only and is not a secure channel for sharing personal health information.
          </p>
          <p className="text-sm text-gray-700">
            For specific questions about your health or treatment, please call our office at (866) 227-2708 or use our secure client portal.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HIPAADisclaimer;
