
import dynamic from "next/dynamic";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ErrorBoundary from "@/components/ErrorBoundary";
import ClientOnlyWithFallback from "@/components/ClientOnlyWithFallback";

// Dynamically import the VideoTestimonialGrid component with SSR disabled
const VideoTestimonialGrid = dynamic(() => import("./VideoTestimonialGrid"), { ssr: false });

// Sample video testimonial data
const sampleVideos = [
  {
    id: "1",
    title: "Finding Hope Through Depression",
    description: "Sarah shares her journey of overcoming depression with therapy",
    videoUrl: "/videos/testimonial-1.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136",
    duration: "2:15",
    category: "Depression & Anxiety",
    tags: ["depression", "recovery", "hope"]
  },
  {
    id: "2",
    title: "Embracing My True Self",
    description: "Alex discusses their gender identity journey and finding acceptance",
    videoUrl: "/videos/testimonial-2.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1596075780750-81249df16d19",
    duration: "3:45",
    category: "Gender Identity",
    tags: ["transgender", "acceptance", "growth"]
  },
  {
    id: "3",
    title: "Navigating Life Changes",
    description: "Michael shares how therapy helped him through career transition",
    videoUrl: "/videos/testimonial-3.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
    duration: "2:30",
    category: "Life Transitions",
    tags: ["career", "change", "growth"]
  }
];

export default function VideoTestimonialSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Real Stories of Transformation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear directly from clients about their therapy journeys and the positive changes they've experienced.
          </p>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Client Video Testimonials</CardTitle>
            <CardDescription>
              Watch stories from real clients who have found healing and growth through therapy.
              All testimonials shared with explicit permission and some details changed to protect privacy.
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <ErrorBoundary componentName="Video Testimonials">
              <ClientOnlyWithFallback 
                skeletonHeight="h-96" 
                skeletonClassName="rounded-lg"
                fallback={
                  <div className="text-center p-8 bg-amber-50 rounded-lg border border-amber-100">
                    <p className="text-amber-800 font-medium">Loading video testimonials...</p>
                  </div>
                }
              >
                <VideoTestimonialGrid videos={sampleVideos} />
              </ClientOnlyWithFallback>
            </ErrorBoundary>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
