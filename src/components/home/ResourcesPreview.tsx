
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BookOpen, FileText, Video } from "lucide-react";

export default function ResourcesPreview() {
  const resources = [
    {
      title: "Understanding Depression and Anxiety",
      description: "Learn about the signs, symptoms, and treatment options for common mental health concerns.",
      type: "Article",
      icon: <FileText className="h-6 w-6 text-amber-600" />,
      link: "/resources#depression"
    },
    {
      title: "Coping Skills for Anxiety and Stress",
      description: "Practical techniques you can use to manage anxiety and stress in your daily life.",
      type: "Guide",
      icon: <BookOpen className="h-6 w-6 text-amber-600" />,
      link: "/resources#anxiety"
    },
    {
      title: "Mindfulness Practices for Daily Life",
      description: "Simple mindfulness exercises to reduce stress and increase well-being.",
      type: "Guide",
      icon: <Video className="h-6 w-6 text-amber-600" />,
      link: "/resources#mindfulness"
    }
  ];

  return (
    <section className="py-16 bg-amber-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Helpful Resources</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Educational materials to support your mental health journey, whether you're a client or just looking for information.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {resources.map((resource, index) => (
            <Card key={index} className="border-amber-200 bg-white hover:shadow-md transition-shadow duration-300">
              <CardHeader className="pb-2">
                <div className="flex items-center mb-2">
                  {resource.icon}
                  <span className="ml-2 text-sm font-medium text-amber-600">{resource.type}</span>
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">{resource.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 text-base">
                  {resource.description}
                </CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild variant="outline" className="w-full border-amber-300 text-amber-700 hover:bg-amber-50 h-11 min-w-[180px]">
                  <Link href={resource.link}>
                    Access Resource
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild className="bg-amber-600 hover:bg-amber-700 h-11 min-w-[180px]">
            <Link href="/resources">
              View All Resources
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
