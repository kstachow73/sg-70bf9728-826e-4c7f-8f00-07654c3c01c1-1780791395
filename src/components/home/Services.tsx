
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, Users, Clock, Sparkles, Heart } from "lucide-react";
import Link from "next/link";

export default function Services() {
  const services = [
    {
      id: "depression-anxiety",
      icon: <Brain className="h-12 w-12 text-amber-600" />,
      title: "Depression & Anxiety",
      description: "If you're feeling overwhelmed, stuck, or constantly on edge, I can help you develop practical coping strategies and rediscover joy and calm in your daily life.",
      link: "/services#depression-anxiety"
    },
    {
      id: "individual",
      icon: <Sparkles className="h-12 w-12 text-amber-600" />,
      title: "Individual Therapy",
      description: "Together, we'll explore your unique experiences and challenges in a supportive environment, helping you gain insights and develop skills to create meaningful change.",
      link: "/services#individual"
    },
    {
      id: "family",
      icon: <Users className="h-12 w-12 text-amber-600" />,
      title: "Family Therapy",
      description: "Build stronger connections, improve communication, and resolve conflicts with professional guidance that helps your family thrive through challenges together.",
      link: "/services#family"
    },
    {
      id: "telehealth",
      icon: <Clock className="h-12 w-12 text-amber-600" />,
      title: "Telehealth Services",
      description: "Access the same quality care from the comfort of your home with secure, HIPAA-compliant video sessions that fit your busy schedule and lifestyle.",
      link: "/services#telehealth"
    },
    {
      id: "specialized",
      icon: <Heart className="h-12 w-12 text-amber-600" />,
      title: "Specialized Services",
      description: "Receive tailored support for trauma, grief, gender-affirming care, and life transitions in a safe, affirming space that honors your unique journey.",
      link: "/services#specialized"
    }
  ];

  return (
    <section id="services" className="py-16 bg-amber-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How I Can Help You</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            I offer evidence-based therapy approaches tailored to your unique needs and goals, helping you overcome challenges and build a more fulfilling life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service) => (
            <Card key={service.id} className="border-amber-200 hover:shadow-md transition-shadow duration-300">
              <CardContent className="p-6 flex flex-col items-center text-center h-full">
                <div className="bg-white p-4 rounded-full mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 flex-grow">{service.description}</p>
                <Button asChild variant="outline" className="w-full mt-auto">
                  <Link href={service.link}>
                    Learn More
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-700">
            <Link href="/services">
              Explore All Services
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
