
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Heart, Users, Brain, Shield, Clock, Sparkles, Lightbulb, Leaf } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Addiction Treatment",
      description: "Comprehensive treatment for substance use disorders, including alcohol, opioids, and other drugs, with a focus on sustainable recovery.",
      icon: <Shield className="h-10 w-10 text-blue-600" />,
      link: "/services#addiction"
    },
    {
      title: "Depression Therapy",
      description: "Evidence-based approaches to help you manage symptoms of depression and rediscover joy and purpose in your life.",
      icon: <Heart className="h-10 w-10 text-blue-600" />,
      link: "/services#depression"
    },
    {
      title: "Anxiety Treatment",
      description: "Practical techniques to reduce anxiety, manage panic attacks, and develop healthier coping mechanisms for stress.",
      icon: <Brain className="h-10 w-10 text-blue-600" />,
      link: "/services#anxiety"
    },
    {
      title: "Trauma Recovery",
      description: "Specialized support for healing from past trauma using evidence-based approaches to help you reclaim your life.",
      icon: <Leaf className="h-10 w-10 text-blue-600" />,
      link: "/services#trauma"
    },
    {
      title: "Telehealth Services",
      description: "Convenient, secure virtual therapy sessions providing quality care from the comfort of your home for Michigan residents.",
      icon: <Clock className="h-10 w-10 text-blue-600" />,
      link: "/services#telehealth"
    },
    {
      title: "Dual Diagnosis Treatment",
      description: "Integrated treatment for co-occurring mental health and substance use disorders, addressing both conditions simultaneously.",
      icon: <Sparkles className="h-10 w-10 text-blue-600" />,
      link: "/services#dual-diagnosis"
    },
    {
      title: "Cognitive Behavioral Therapy",
      description: "Structured approach to identify and change negative thought patterns and behaviors that contribute to emotional difficulties.",
      icon: <Lightbulb className="h-10 w-10 text-blue-600" />,
      link: "/services#cbt"
    },
    {
      title: "Motivational Interviewing",
      description: "Collaborative conversation style that strengthens your motivation and commitment to change, particularly effective for addiction recovery.",
      icon: <Users className="h-10 w-10 text-blue-600" />,
      link: "/services#motivational-interviewing"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Treatment Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Offering compassionate, evidence-based therapeutic approaches tailored to your unique needs and recovery goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-gray-200 hover:shadow-md transition-shadow duration-300">
              <CardHeader className="pb-2">
                <div className="mb-4">{service.icon}</div>
                <CardTitle className="text-xl font-semibold text-gray-900">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 mb-6 min-h-[80px]">
                  {service.description}
                </CardDescription>
                <Button asChild variant="outline" className="w-full">
                  <Link href={service.link}>
                    Learn More
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
            <Link href="/services">
              View All Services
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
