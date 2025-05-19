
"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import VideoTestimonial from "./VideoTestimonial";

interface VideoTestimonialGridProps {
  videos: {
    id: string;
    title: string;
    description: string;
    videoUrl: string;
    thumbnailUrl: string;
    duration: string;
    category: string;
    tags: string[];
  }[];
}

export default function VideoTestimonialGrid({ videos }: VideoTestimonialGridProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  
  const categories = ["all", ...new Set(videos.map(video => video.category))];
  
  const filteredVideos = activeCategory === "all" 
    ? videos 
    : videos.filter(video => video.category === activeCategory);
  
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Client Success Stories</h2>
        <Tabs value={activeCategory} onValueChange={setActiveCategory}>
          <TabsList>
            {categories.map((category) => (
              <TabsTrigger key={category} value={category} className="capitalize">
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVideos.map((video) => (
          <VideoTestimonial key={video.id} video={video} />
        ))}
      </div>
      
      <div className="text-center">
        <Button variant="outline">
          Load More Stories
        </Button>
      </div>
    </div>
  );
}
