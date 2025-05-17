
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
      description: "Evidence-based therapy for managing symptoms of depression and anxiety. Learn practical coping strategies and techniques to reclaim your life.",
      link: "/services#depression-anxiety"
    },
    {
      id: "individual",
      icon: <Sparkles className="h-12 w-12 text-amber-600" />,
      title: "Individual Therapy",
      description: "Personalized one-on-one therapy sessions tailored to your unique needs, goals, and identity. A safe, affirming space for all clients.",
      link: "/services#individual"
    },
    {
      id: "family",
      icon: <Users className="h-12 w-12 text-amber-600" />,
      title: "Family Therapy",
      description: "Strengthen family relationships, improve communication, and resolve conflicts with professional guidance and support.",
      link: "/services#family"
    },
    {
      id: "telehealth",
      icon: <Clock className="h-12 w-12 text-amber-600" />,
      title: "Telehealth Services",
      description: "Convenient, secure online therapy sessions from the comfort of your home. Same quality care, greater flexibility.",
      link: "/services#telehealth"
    },
    {
      id: "specialized",
      icon: <Heart className="h-12 w-12 text-amber-600" />,
      title: "Specialized Services",
      description: "Additional expertise in trauma-informed therapy, grief counseling, gender-affirming care, and navigating life transitions.",
      link: "/services#specialized"
    }
  ];

  return (
    <section id="services" className="py-16 bg-amber-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Services Offered</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Specialized therapy services to support your mental health and well-being. Each approach is tailored to your unique needs and goals.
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
              View All Services
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
