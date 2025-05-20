
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import ClientOnlyWithFallback from "@/components/ClientOnlyWithFallback";
import Image from "next/image";

interface VideoTestimonial {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  patientName: string;
  patientAge?: number;
  concern: string;
}

interface VideoTestimonialSectionProps {
  title?: string;
  description?: string;
  testimonials: VideoTestimonial[];
}

export default function VideoTestimonialSection({
  title = "Hear From Our Clients",
  description = "Real stories from real people who have experienced positive changes through therapy",
  testimonials
}: VideoTestimonialSectionProps) {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">{description}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <VideoTestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}

function VideoTestimonialCard({ testimonial }: { testimonial: VideoTestimonial }) {
  return (
    <Card className="overflow-hidden border-sage-200 hover:shadow-md transition-shadow duration-300 h-full flex flex-col">
      <div className="relative aspect-video">
        <ClientOnlyWithFallback
          fallback={
            <div className="w-full h-full bg-gray-200 animate-pulse flex items-center justify-center">
              <span className="sr-only">Loading video thumbnail</span>
            </div>
          }
        >
          <div className="relative w-full h-full">
            <Image
              src={testimonial.thumbnailUrl}
              alt={`Thumbnail for ${testimonial.title} video testimonial`}
              className="object-cover"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center group-hover:bg-opacity-40 transition-all duration-300">
              <Button 
                variant="outline" 
                size="icon" 
                className="rounded-full w-16 h-16 bg-white bg-opacity-80 hover:bg-opacity-100 text-sage-700"
                aria-label={`Play video: ${testimonial.title}`}
              >
                <Play className="h-8 w-8" />
              </Button>
            </div>
          </div>
        </ClientOnlyWithFallback>
      </div>
      
      <CardContent className="flex-grow flex flex-col p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{testimonial.title}</h3>
        <p className="text-gray-600 mb-4 flex-grow">{testimonial.description}</p>
        <div className="mt-auto">
          <p className="font-medium text-gray-900">{testimonial.patientName}</p>
          <p className="text-sm text-gray-500">
            {testimonial.patientAge ? `${testimonial.patientAge}, ` : ""}
            {testimonial.concern}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
