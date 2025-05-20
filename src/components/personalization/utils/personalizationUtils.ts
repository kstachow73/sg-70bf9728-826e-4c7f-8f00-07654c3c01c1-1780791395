
import { Resource } from "../types";

export const generatePersonalizedCTA = (primaryConcern: string | undefined): string => {
  if (primaryConcern === "depression") {
    return "Take the first step toward feeling better";
  } else if (primaryConcern === "anxiety") {
    return "Start your journey to a calmer mind";
  } else if (primaryConcern === "identity") {
    return "Begin your authentic journey with support";
  } else if (primaryConcern === "relationships") {
    return "Build healthier connections with expert guidance";
  } else {
    return "Schedule a consultation to learn more";
  }
};

export const sortResourcesByRelevance = (
  resources: Resource[],
  selectedTags: string[],
  isMichigan: boolean
): Resource[] => {
  const tagCounts: Record<string, number> = {};
  
  // Count occurrences of each resource tag in selected tags
  resources.forEach(resource => {
    tagCounts[resource.id] = resource.tags.filter(tag => 
      selectedTags.includes(tag)
    ).length;
  });
  
  // Sort resources by relevance (number of matching tags)
  return [...resources].sort((a, b) => {
    // Prioritize Michigan resources for Michigan users
    if (isMichigan) {
      const aIsMichigan = a.tags.some(tag => tag === "michigan" || tag === "grand-blanc" || tag === "local");
      const bIsMichigan = b.tags.some(tag => tag === "michigan" || tag === "grand-blanc" || tag === "local");
      
      if (aIsMichigan && !bIsMichigan) return -1;
      if (!aIsMichigan && bIsMichigan) return 1;
    }
    
    return (tagCounts[b.id] || 0) - (tagCounts[a.id] || 0);
  });
};
