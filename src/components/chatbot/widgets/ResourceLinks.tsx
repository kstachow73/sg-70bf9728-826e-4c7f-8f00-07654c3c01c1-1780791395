
import React from "react";

const ResourceLinks = () => {
  const resources = [
    {
      title: "Understanding Substance Use Disorders",
      link: "/resources#substance-use",
    },
    {
      title: "Coping Skills for Anxiety and Stress",
      link: "/resources#anxiety",
    },
    {
      title: "Depression Resources",
      link: "/resources#depression",
    },
    {
      title: "Recovery Support",
      link: "/resources#recovery",
    },
  ];

  return (
    <div className="resource-links-container p-2">
      <p className="mb-3 text-gray-700">Here are some helpful resources:</p>
      <ul className="space-y-2">
        {resources.map((resource, index) => (
          <li key={index}>
            <a
              href={resource.link}
              className="text-amber-600 hover:text-amber-700 underline"
            >
              {resource.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ResourceLinks;
