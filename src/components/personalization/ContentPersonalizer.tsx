
    
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, Brain, Heart, Lightbulb, Users, Clock } from "lucide-react";
import Link from "next/link";

interface ContentItem {
  id: string;
  title: string;
  description: string;
  link: string;
  category: string;
  tags: string[];
  priority: number;
}

interface ContentPersonalizerProps {
  title?: string;
  description?: string;
  initialCategory?: string;
  showTabs?: boolean;
  maxItems?: number;
}

const initialContentItems: ContentItem[] = [
  {
    id: "1",
    title: "Understanding Anxiety: Causes and Management",
    description: "Learn about the root causes of anxiety and effective strategies to manage symptoms.",
    link: "/resources#anxiety",
    category: "anxiety",
    tags: ["anxiety", "stress", "coping", "beginners"],
    priority: 5,
  },
  {
    id: "2",
    title: "Depression Recovery Roadmap",
    description: "A step-by-step guide to understanding and recovering from depression.",
    link: "/resources#depression",
    category: "depression",
    tags: ["depression", "recovery", "self-care"],
    priority: 4,
  },
  {
    id: "3",
    title: "Building Healthy Relationships",
    description: "Explore techniques for improving communication and establishing boundaries.",
    link: "/resources#relationships",
    category: "relationships",
    tags: ["relationships", "communication", "boundaries"],
    priority: 3,
  },
  {
    id: "4",
    title: "Mindfulness Practices for Daily Life",
    description: "Simple mindfulness exercises you can incorporate into your everyday routine.",
    link: "/resources#mindfulness",
    category: "mindfulness",
    tags: ["mindfulness", "meditation", "stress-reduction", "beginners"],
    priority: 4,
  },
  {
    id: "5",
    title: "Trauma Recovery: The Path Forward",
    description: "Understanding trauma responses and the journey toward healing.",
    link: "/resources#trauma",
    category: "trauma",
    tags: ["trauma", "recovery", "ptsd", "healing"],
    priority: 3,
  },
  {
    id: "6",
    title: "Self-Care Strategies for Mental Wellness",
    description: "Practical self-care approaches to maintain and improve your mental health.",
    link: "/resources#self-care",
    category: "self-care",
    tags: ["self-care", "wellness", "health", "beginners"],
    priority: 5,
  },
  {
    id: "7",
    title: "Managing Stress in Uncertain Times",
    description: "Techniques to handle stress during periods of change and uncertainty.",
    link: "/resources#stress",
    category: "stress",
    tags: ["stress", "coping", "anxiety", "change"],
    priority: 4,
  },
  {
    id: "8",
    title: "Improving Sleep Quality",
    description: "Evidence-based approaches to getting better sleep and improving your mental health.",
    link: "/resources#sleep",
    category: "sleep",
    tags: ["sleep", "insomnia", "health", "wellness"],
    priority: 3,
  },
];

export default function ContentPersonalizer({
  title = "Recommended Resources",
  description = "Content tailored to your interests",
  initialCategory = "all",
  showTabs = true,
  maxItems = 3,
}: ContentPersonalizerProps) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [userInterests, setUserInterests] = useState<string[]>([]);
  const [personalizedContent, setPersonalizedContent] = useState<ContentItem[]>([]);
  const [contentItems] = useState<ContentItem[]>(initialContentItems);


  const categories = [
    { id: "all", name: "All Topics", icon: <Lightbulb className="h-4 w-4" /> },
    { id: "anxiety", name: "Anxiety", icon: <Brain className="h-4 w-4" /> },
    { id: "depression", name: "Depression", icon: <Heart className="h-4 w-4" /> },
    { id: "relationships", name: "Relationships", icon: <Users className="h-4 w-4" /> },
    { id: "self-care", name: "Self-Care", icon: <Clock className="h-4 w-4" /> },
  ];

  useEffect(() => {
    const storedInterests = localStorage.getItem("userInterests");
    const initialInterests = storedInterests ? JSON.parse(storedInterests) : [];
    
    const url = window.location.pathname;
    let newInterests = [...initialInterests];
    
    if (url.includes("anxiety") || url.includes("stress")) {
      if (!newInterests.includes("anxiety")) newInterests.push("anxiety");
    }
    
    if (url.includes("depression")) {
      if (!newInterests.includes("depression")) newInterests.push("depression");
    }
    
    if (url.includes("relationship") || url.includes("family")) {
      if (!newInterests.includes("relationships")) newInterests.push("relationships");
    }
    
    if (newInterests.length > initialInterests.length) {
      localStorage.setItem("userInterests", JSON.stringify(newInterests));
    }
    
    setUserInterests(newInterests);
  }, []);

  useEffect(() => {
    let filteredContent = [...contentItems];
    
    if (activeCategory !== "all") {
      filteredContent = filteredContent.filter(item => item.category === activeCategory);
    }
    
    filteredContent.sort((a, b) => {
      const aInterestScore = userInterests.filter(interest => 
        a.tags.includes(interest)).length;
      const bInterestScore = userInterests.filter(interest => 
        b.tags.includes(interest)).length;
      
      if (aInterestScore !== bInterestScore) {
        return bInterestScore - aInterestScore;
      }
      
      return b.priority - a.priority;
    });
    
    setPersonalizedContent(filteredContent.slice(0, maxItems));
  }, [activeCategory, userInterests, maxItems, contentItems]);

  return (
    <div className="w-full">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="text-gray-600">{description}</p>
      </div>
      
      {showTabs && (
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="mb-6">
          <TabsList className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5">
            {categories.map(category => (
              <TabsTrigger key={category.id} value={category.id} className="flex items-center text-xs sm:text-sm">
                {category.icon}
                <span className="ml-1 sm:ml-2">{category.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}
      
      <div className="grid gap-4 md:grid-cols-3">
        {personalizedContent.map(item => (
          <Card key={item.id} className="overflow-hidden hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 mb-4 line-clamp-3">{item.description}</p>
              <Button asChild variant="outline" className="w-full">
                <Link href={item.link} className="flex items-center justify-center">
                  <span>Learn More</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {personalizedContent.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">No content available for this category.</p>
        </div>
      )}
    </div>
  );
}
  