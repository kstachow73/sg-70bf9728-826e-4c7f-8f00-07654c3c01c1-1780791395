
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Brain, Users, Clock, Sparkles } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Depression & Anxiety",
      description: "Evidence-based therapy to help manage symptoms of depression and anxiety, develop coping skills, and improve overall well-being.",
      icon: <Brain className="h-10 w-10 text-amber-600" />,
      link: "/services#depression-anxiety"
    },
    {
      title: "Individual Therapy",
      description: "One-on-one sessions tailored to your specific needs, goals, and challenges using various therapeutic approaches.",
      icon: <Sparkles className="h-10 w-10 text-amber-600" />,
      link: "/services#individual"
    },
    {
      title: "Family Therapy",
      description: "Support for families affected by substance use or mental health issues, focusing on communication and healing relationships.",
      icon: <Users className="h-10 w-10 text-amber-600" />,
      link: "/services#family"
    },
    {
      title: "Telehealth Services",
      description: "Convenient and confidential therapy sessions available online for those unable to attend in-person appointments.",
      icon: <Clock className="h-10 w-10 text-amber-600" />,
      link: "/services#telehealth"
    }
  ];

  return (
    <section id="services" className="py-16 bg-amber-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Specialized treatment for depression, anxiety, and other mental health concerns in Grand Blanc, Michigan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-amber-200 bg-white hover:shadow-md transition-shadow duration-300">
              <CardHeader className="pb-2">
                <div className="mb-4">{service.icon}</div>
                <CardTitle className="text-xl font-bold text-gray-900">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 text-base">
                  {service.description}
                </CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild variant="outline" className="w-full border-amber-300 text-amber-700 hover:bg-amber-50 h-11 min-w-[180px]">
                  <Link href={service.link}>
                    Learn More
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild className="bg-amber-600 hover:bg-amber-700 h-11 min-w-[180px]">
            <Link href="/services">
              View All Services
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
