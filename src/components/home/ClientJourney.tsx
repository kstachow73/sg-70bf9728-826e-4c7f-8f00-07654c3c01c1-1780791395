
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, PhoneCall, Calendar, FileText, ArrowRight, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ClientJourney() {
  const steps = [
    {
      title: "Initial Contact",
      description: "Reach out via phone, email, or the contact form. I'll respond within 24-48 hours to briefly discuss your needs and answer initial questions.",
      icon: <PhoneCall className="h-8 w-8 text-amber-600" />
    },
    {
      title: "Scheduling",
      description: "We'll find a time that works for your schedule, and I'll provide all the information you need to prepare for your first appointment.",
      icon: <Calendar className="h-8 w-8 text-amber-600" />
    },
    {
      title: "First Session",
      description: "We'll discuss what brings you to therapy, your history, and your goals. This session helps us determine the best approach for your unique situation.",
      icon: <FileText className="h-8 w-8 text-amber-600" />
    },
    {
      title: "Ongoing Therapy",
      description: "Together, we'll work through challenges, develop new skills, and track your progress. Sessions are typically weekly or biweekly.",
      icon: <Users className="h-8 w-8 text-amber-600" />
    },
    {
      title: "Growth & Independence",
      description: "As you progress, we'll adjust our approach and frequency. My goal is to help you develop the tools to navigate life's challenges independently.",
      icon: <CheckCircle2 className="h-8 w-8 text-amber-600" />
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Your Therapy Journey</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Understanding what to expect when working with me helps ease anxiety about starting therapy. Here's how the process typically unfolds:
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 gap-8">
            {steps.map((step, index) => (
              <Card key={index} className="border-amber-200 bg-white">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                    <div className="bg-amber-50 p-4 rounded-full">
                      {step.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Step {index + 1}: {step.title}
                      </h3>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                    {index < steps.length - 1 && (
                      <div className="hidden md:block">
                        <ArrowRight className="h-6 w-6 text-amber-300" />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-12 bg-amber-50 p-8 rounded-lg max-w-3xl mx-auto">
          <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">Ready to Begin Your Journey?</h3>
          <p className="text-gray-600 text-center mb-6">
            Taking the first step can be the hardest part. I'm here to make the process as comfortable and straightforward as possible.
          </p>
          <div className="flex justify-center">
            <Button asChild className="bg-amber-600 hover:bg-amber-700 text-white font-medium py-3 px-6 rounded-lg transition-colors">
              <a href="https://ahealthieryoucounselingcenter.clientsecure.me/" target="_blank" rel="noopener noreferrer">
                Schedule a Consultation
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
