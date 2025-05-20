
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Brain, Users, Video, Heart } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "depression-anxiety",
      icon: <Brain className="h-10 w-10 text-sage-600" />,
      title: "Depression & Anxiety",
      description: "Evidence-based therapy for mood disorders, anxiety, panic, and stress management using CBT, mindfulness, and other proven approaches.",
      link: "/services/depression-anxiety"
    },
    {
      id: "individual-therapy",
      icon: <Heart className="h-10 w-10 text-sage-600" />,
      title: "Individual Therapy",
      description: "Personalized one-on-one therapy for adults facing life transitions, relationship issues, grief, trauma, and personal growth.",
      link: "/services/individual-therapy"
    },
    {
      id: "transgender-care",
      icon: <Users className="h-10 w-10 text-sage-600" />,
      title: "Gender-Affirming Care",
      description: "Supportive therapy for gender exploration, transition support, and letters for gender-affirming medical care following WPATH standards.",
      link: "/services/transgender-care"
    },
    {
      id: "telehealth",
      icon: <Video className="h-10 w-10 text-sage-600" />,
      title: "Telehealth Services",
      description: "Secure, HIPAA-compliant virtual therapy sessions offering the same quality care with added convenience and accessibility.",
      link: "/services/telehealth"
    }
  ];

  return (
    <section id="services" className="py-16 bg-sage-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">My Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Evidence-based therapy services tailored to your unique needs, delivered with my compassion and expertise.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {services.map((service) => (
            <Card key={service.id} className="border-sage-200 hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="bg-white p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-auto">{service.description}</p>
                <div className="mt-6 pt-4 border-t border-sage-100">
                  <Button 
                    asChild 
                    variant="outline" 
                    className="w-full border-sage-400 text-sage-700 hover:bg-sage-50 h-10"
                  >
                    <Link href={service.link}>
                      Learn More
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <Button 
            asChild 
            size="lg" 
            className="bg-sage-600 hover:bg-sage-700 text-white h-12 px-8 text-base font-medium"
          >
            <Link href="/services">
              View All Services
            </Link>
          </Button>
          
          <div className="mt-10 max-w-3xl mx-auto">
            <div className="bg-white p-6 rounded-lg border border-sage-200 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-3">LGBTQ+ Affirming Care</h3>
              <p className="text-gray-600 mb-4">
                As a therapist at A Healthier You Counseling Center, I am committed to providing a safe, affirming space for LGBTQ+ individuals. I respect and validate your identity, experiences, and journey.
              </p>
              <Button 
                asChild 
                variant="outline" 
                className="border-sage-400 text-sage-700 hover:bg-sage-50"
              >
                <Link href="/services/transgender-care">
                  Learn About My Affirming Approach
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
