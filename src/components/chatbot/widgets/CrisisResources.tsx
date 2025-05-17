
import React from "react";
import { AlertCircle } from "lucide-react";

const CrisisResources = () => {
  const resources = [
    {
      name: "988 Suicide & Crisis Lifeline",
      contact: "Call or text 988",
      description: "24/7 support for anyone in suicidal crisis or emotional distress",
    },
    {
      name: "Crisis Text Line",
      contact: "Text HOME to 741741",
      description: "24/7 crisis support via text message",
    },
    {
      name: "National Helpline (SAMHSA)",
      contact: "1-800-662-4357",
      description: "Treatment referral and information service for mental health",
    },
    {
      name: "Emergency Services",
      contact: "Call 911",
      description: "For immediate emergency assistance",
    },
  ];

  return (
    <div className="crisis-resources-container p-3 bg-red-50 border border-red-200 rounded-md">
      <div className="flex items-center mb-2">
        <AlertCircle size={16} className="text-red-600 mr-2" />
        <p className="font-bold text-red-700">Emergency Resources - Available 24/7</p>
      </div>
      <ul className="space-y-3">
        {resources.map((resource, index) => (
          <li key={index} className="text-gray-700">
            <div className="font-semibold">{resource.name}</div>
            <div className="text-red-600 font-medium">{resource.contact}</div>
            <div className="text-sm">{resource.description}</div>
          </li>
        ))}
      </ul>
      <div className="mt-3 p-2 bg-white rounded border border-red-100">
        <p className="text-sm text-gray-700 font-medium">
          This chatbot is not monitored 24/7 and is not equipped to handle crisis situations. If you or someone you know is in immediate danger, please use one of the resources above.
        </p>
      </div>
    </div>
  );
};

export default CrisisResources;
