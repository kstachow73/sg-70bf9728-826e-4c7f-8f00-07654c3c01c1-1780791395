
import React from "react";
import { Shield } from "lucide-react";

const PrivacyNotice = () => {
  return (
    <div className="privacy-notice-container p-3 bg-blue-50 border border-blue-200 rounded-md">
      <div className="flex items-center mb-2">
        <Shield size={16} className="text-blue-600 mr-2" />
        <p className="font-bold text-blue-700">HIPAA Privacy Notice</p>
      </div>
      <p className="text-sm text-gray-700 mb-2">
        A Healthier You Counseling Center complies with all HIPAA regulations to protect your privacy. This chatbot:
      </p>
      <ul className="text-sm text-gray-700 list-disc pl-5 space-y-1">
        <li>Does not collect or store personal health information</li>
        <li>Is for general information purposes only</li>
        <li>Is not a substitute for secure communication with our office</li>
      </ul>
      <p className="text-sm text-gray-700 mt-2">
        For questions about your specific health information or treatment, please contact our office directly at (866) 227-2708.
      </p>
    </div>
  );
};

export default PrivacyNotice;
