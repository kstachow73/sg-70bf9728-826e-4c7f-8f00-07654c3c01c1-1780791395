
import React from "react";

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
      description: "Treatment referral and information service for substance use and mental health",
    },
    {
      name: "Emergency Services",
      contact: "Call 911",
      description: "For immediate emergency assistance",
    },
  ];

  return (
    <div className="crisis-resources-container p-2 bg-red-50 border border-red-200 rounded-md">
      <p className="font-bold text-red-700 mb-2">Crisis Resources - Available 24/7</p>
      <ul className="space-y-3">
        {resources.map((resource, index) => (
          <li key={index} className="text-gray-700">
            <div className="font-semibold">{resource.name}</div>
            <div className="text-red-600">{resource.contact}</div>
            <div className="text-sm">{resource.description}</div>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-gray-600">
        Note: This chatbot is not monitored 24/7 and is not appropriate for crisis situations.
      </p>
    </div>
  );
};

export default CrisisResources;
