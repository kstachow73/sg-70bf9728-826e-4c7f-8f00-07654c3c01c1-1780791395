
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Heart, Users, Brain, Shield, Clock, Sparkles } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Individual Therapy",
      description: "Personalized counseling for anxiety, depression, stress management, and personal growth in a confidential setting.",
      icon: <Heart className="h-10 w-10 text-teal-600" />,
      link: "/services#individual"
    },
    {
      title: "Couples Counseling",
      description: "Rebuild connection, improve communication, and resolve conflicts to create a healthier, more fulfilling relationship.",
      icon: <Users className="h-10 w-10 text-teal-600" />,
      link: "/services#couples"
    },
    {
      title: "Trauma Recovery",
      description: "Specialized support for healing from past trauma using evidence-based approaches including EMDR therapy.",
      icon: <Shield className="h-10 w-10 text-teal-600" />,
      link: "/services#trauma"
    },
    {
      title: "Online Therapy",
      description: "Convenient, secure virtual sessions providing the same quality care from the comfort of your home.",
      icon: <Clock className="h-10 w-10 text-teal-600" />,
      link: "/services#online"
    },
    {
      title: "Cognitive Behavioral Therapy",
      description: "Practical techniques to identify and transform negative thought patterns affecting your emotional wellbeing.",
      icon: <Brain className="h-10 w-10 text-teal-600" />,
      link: "/services#cbt"
    },
    {
      title: "Mindfulness Practices",
      description: "Learn to reduce stress, manage anxiety, and develop greater awareness through evidence-based mindfulness techniques.",
      icon: <Sparkles className="h-10 w-10 text-teal-600" />,
      link: "/services#mindfulness"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Counseling Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Offering compassionate, evidence-based therapeutic approaches tailored to your unique needs and goals.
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
          <Button asChild size="lg" className="bg-teal-600 hover:bg-teal-700">
            <Link href="/services">
              View All Services
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
