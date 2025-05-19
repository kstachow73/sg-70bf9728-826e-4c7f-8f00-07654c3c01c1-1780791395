
"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface VideoTestimonialProps {
  video: {
    id: string;
    title: string;
    description: string;
    videoUrl: string;
    thumbnailUrl: string;
    duration: string;
    category: string;
    tags: string[];
  };
  className?: string;
}

export default function VideoTestimonial({ video, className }: VideoTestimonialProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  
  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    // Video playback logic would go here
  };
  
  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
    // Video mute logic would go here
  };
  
  return (
    <Card className={cn("overflow-hidden", className)}>
      <div className="relative aspect-video bg-gray-100">
        {/* Video or thumbnail */}
        <div className="absolute inset-0">
          {isPlaying ? (
            <video
              src={video.videoUrl}
              poster={video.thumbnailUrl}
              className="w-full h-full object-cover"
              muted={isMuted}
              autoPlay
              playsInline
            />
          ) : (
            <div className="relative w-full h-full">
              <Image
                src={video.thumbnailUrl}
                alt={video.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          )}
        </div>
        
        {/* Play/Pause overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity hover:bg-black/30">
          <Button
            variant="ghost"
            size="icon"
            className="h-12 w-12 rounded-full bg-white/90 hover:bg-white text-gray-900"
            onClick={handlePlayPause}
          >
            {isPlaying ? (
              <Pause className="h-6 w-6" />
            ) : (
              <Play className="h-6 w-6" />
            )}
          </Button>
        </div>
        
        {/* Video controls */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
          <div className="flex items-center justify-between">
            <Badge className="bg-amber-500 text-white">
              {video.category}
            </Badge>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full bg-white/90 hover:bg-white text-gray-900"
              onClick={handleMuteToggle}
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </div>
      
      <CardHeader>
        <CardTitle className="text-lg">{video.title}</CardTitle>
        <CardDescription>{video.description}</CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {video.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              #{tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
