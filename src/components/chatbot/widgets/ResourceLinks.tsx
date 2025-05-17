
import React from "react";
import { BookOpen } from "lucide-react";

const ResourceLinks = () => {
  const resources = [
    {
      title: "Coping Skills for Anxiety and Stress",
      link: "/resources#anxiety",
      description: "Practical techniques for managing anxiety symptoms"
    },
    {
      title: "Depression Resources",
      link: "/resources#depression",
      description: "Information about depression and treatment approaches"
    },
    {
      title: "Mental Health Education",
      link: "/resources#mental-health",
      description: "General educational materials about mental health"
    },
    {
      title: "Therapy FAQ",
      link: "/#faq",
      description: "Answers to common questions about therapy"
    },
  ];

  return (
    <div className="resource-links-container p-3 bg-amber-50 border border-amber-200 rounded-md">
      <div className="flex items-center mb-2">
        <BookOpen size={16} className="text-amber-600 mr-2" />
        <p className="font-medium text-gray-800">Educational Resources</p>
      </div>
      <p className="mb-3 text-sm text-gray-700">
        These resources provide general information and are not a substitute for professional mental health advice:
      </p>
      <ul className="space-y-2">
        {resources.map((resource, index) => (
          <li key={index} className="bg-white p-2 rounded border border-amber-100">
            <a
              href={resource.link}
              className="text-amber-600 hover:text-amber-700 font-medium"
            >
              {resource.title}
            </a>
            <p className="text-xs text-gray-600 mt-1">{resource.description}</p>
          </li>
        ))}
      </ul>
      <p className="text-xs text-gray-500 mt-3 text-center">
        For personalized guidance, please schedule an appointment with Kevin
      </p>
    </div>
  );
};

export default ResourceLinks;
