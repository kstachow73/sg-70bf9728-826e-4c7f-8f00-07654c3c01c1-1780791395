
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Book, Video, Link as LinkIcon } from "lucide-react";
import Link from "next/link";

export default function Resources() {
  const resources = [
    {
      title: "Understanding Addiction",
      description: "Learn about the science of addiction, common misconceptions, and how substance use disorders develop and can be treated.",
      icon: <FileText className="h-8 w-8 text-blue-600" />,
      type: "Article"
    },
    {
      title: "Relapse Prevention Strategies",
      description: "Practical techniques and tools to identify triggers, manage cravings, and maintain recovery over the long term.",
      icon: <Book className="h-8 w-8 text-blue-600" />,
      type: "Guide"
    },
    {
      title: "Coping with Anxiety and Depression",
      description: "Evidence-based strategies for managing symptoms of anxiety and depression without turning to substances.",
      icon: <Video className="h-8 w-8 text-blue-600" />,
      type: "Video"
    },
    {
      title: "Trauma Recovery Resources",
      description: "Helpful information and exercises for understanding and healing from trauma that may contribute to substance use.",
      icon: <FileText className="h-8 w-8 text-blue-600" />,
      type: "Article"
    },
    {
      title: "Self-Care Assessment Worksheet",
      description: "Evaluate your current self-care practices and identify areas for improvement to support your recovery journey.",
      icon: <FileText className="h-8 w-8 text-blue-600" />,
      type: "Worksheet"
    },
    {
      title: "Recommended Reading List",
      description: "Books on addiction recovery, mental health, and personal growth that I often recommend to clients.",
      icon: <Book className="h-8 w-8 text-blue-600" />,
      type: "List"
    }
  ];

  const links = [
    {
      title: "Substance Abuse and Mental Health Services Administration (SAMHSA)",
      url: "https://www.samhsa.gov",
      description: "National helpline, treatment locator, and resources for substance use and mental health disorders."
    },
    {
      title: "National Institute on Drug Abuse (NIDA)",
      url: "https://www.drugabuse.gov",
      description: "Research-based information on drug use, addiction, and treatment options."
    },
    {
      title: "Alcoholics Anonymous (AA)",
      url: "https://aa.org",
      description: "Information about AA meetings and the 12-step approach to alcohol addiction recovery."
    }
  ];

  return (
    <Layout>
      <div className="bg-blue-50 py-12">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Recovery Resources</h1>
            <p className="text-xl text-gray-600">
              Educational materials to support your recovery journey between sessions.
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
                    <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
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
                    <LinkIcon className="h-5 w-5 text-blue-600 mr-2" />
                    <CardTitle className="text-lg font-semibold text-gray-900">{link.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4">
                    {link.description}
                  </CardDescription>
                  <Button asChild variant="link" className="text-blue-600 p-0">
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
            If you're struggling with addiction or mental health issues, I'm here to help.
          </p>
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
            <Link href="/contact">
              Schedule a Consultation
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
