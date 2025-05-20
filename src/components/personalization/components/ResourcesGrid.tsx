
import React from "react";
import ResourceCard from "./ResourceCard";
import { Resource } from "../types";

interface ResourcesGridProps {
  resources: Resource[];
}

export default function ResourcesGrid({ resources }: ResourcesGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {resources.map((resource, index) => (
        <ResourceCard 
          key={resource.id} 
          resource={resource} 
          index={index} 
        />
      ))}
    </div>
  );
}
