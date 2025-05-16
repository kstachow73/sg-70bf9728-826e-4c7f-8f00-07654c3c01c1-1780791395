
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Book, Video, Link as LinkIcon } from "lucide-react";
import Link from "next/link";

export default function Resources() {
  const resources = [
    {
      title: "Understanding Anxiety",
      description: "Learn about the different types of anxiety disorders, common symptoms, and effective coping strategies.",
      icon: <FileText className="h-8 w-8 text-teal-600" />,
      type: "Article"
    },
    {
      title: "Mindfulness Meditation Guide",
      description: "A beginner's guide to mindfulness meditation with simple exercises you can practice at home.",
      icon: <Book className="h-8 w-8 text-teal-600" />,
      type: "Guide"
    },
    {
      title: "Improving Communication in Relationships",
      description: "Practical techniques for better listening, expressing needs, and resolving conflicts in relationships.",
      icon: <Video className="h-8 w-8 text-teal-600" />,
      type: "Video"
    },
    {
      title: "Trauma Recovery Resources",
      description: "Helpful information and exercises for understanding and healing from trauma.",
      icon: <FileText className="h-8 w-8 text-teal-600" />,
      type: "Article"
    },
    {
      title: "Self-Care Assessment Worksheet",
      description: "Evaluate your current self-care practices and identify areas for improvement.",
      icon: <FileText className="h-8 w-8 text-teal-600" />,
      type: "Worksheet"
    },
    {
      title: "Recommended Reading List",
      description: "Books on mental health, relationships, and personal growth that I often recommend to clients.",
      icon: <Book className="h-8 w-8 text-teal-600" />,
      type: "List"
    }
  ];

  const links = [
    {
      title: "National Alliance on Mental Illness (NAMI)",
      url: "https://www.nami.org",
      description: "Information, support groups, and resources for individuals and families affected by mental illness."
    },
    {
      title: "Psychology Today",
      url: "https://www.psychologytoday.com",
      description: "Articles, therapist directory, and mental health information."
    },
    {
      title: "Anxiety and Depression Association of America",
      url: "https://adaa.org",
      description: "Resources for anxiety, depression, and related disorders."
    }
  ];

  return (
    <Layout>
      <div className="bg-teal-50 py-12">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Therapy Resources</h1>
            <p className="text-xl text-gray-600">
              Educational materials to support your mental health journey between sessions.
            </p>
          </div>
        </div>
      </div>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Free Resources</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((resource, index) => (
              <Card key={index} className="border-gray-200 hover:shadow-md transition-shadow duration-300">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="mb-2">{resource.icon}</div>
                    <span className="text-sm font-medium text-teal-600 bg-teal-50 px-2 py-1 rounded">
                      {resource.type}
                    </span>
                  </div>
                  <CardTitle className="text-xl font-semibold text-gray-900">{resource.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-6">
                    {resource.description}
                  </CardDescription>
                  <Button variant="outline" className="w-full">
                    Access Resource
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Helpful Links</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {links.map((link, index) => (
              <Card key={index} className="border-gray-200">
                <CardHeader className="pb-2">
                  <div className="flex items-center mb-2">
                    <LinkIcon className="h-5 w-5 text-teal-600 mr-2" />
                    <CardTitle className="text-lg font-semibold text-gray-900">{link.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4">
                    {link.description}
                  </CardDescription>
                  <Button asChild variant="link" className="text-teal-600 p-0">
                    <a href={link.url} target="_blank" rel="noopener noreferrer">
                      Visit Website
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Need Personalized Support?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            While these resources can be helpful, they're not a substitute for professional therapy. 
            If you're struggling, I'm here to help.
          </p>
          <Button asChild size="lg" className="bg-teal-600 hover:bg-teal-700">
            <Link href="/contact">
              Schedule a Consultation
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
