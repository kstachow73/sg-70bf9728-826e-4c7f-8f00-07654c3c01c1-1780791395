
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, PhoneCall, Calendar, FileText, ArrowRight, Users } from "lucide-react";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import { useState } from "react";

export default function ClientJourney() {
  const [activeStep, setActiveStep] = useState(0);
  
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

        <div className="max-w-5xl mx-auto mb-12">
          {/* Progress bar */}
          <div className="hidden md:flex items-center justify-between mb-8">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center relative">
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center z-10 transition-colors duration-300 ${
                    index <= activeStep ? 'bg-amber-600 text-white' : 'bg-amber-100 text-amber-600'
                  }`}
                  onClick={() => setActiveStep(index)}
                >
                  {index + 1}
                </div>
                <p className="mt-2 text-sm font-medium text-gray-700">{step.title}</p>
                {index < steps.length - 1 && (
                  <div className={`absolute top-5 left-10 w-full h-0.5 transition-colors duration-300 ${
                    index < activeStep ? 'bg-amber-600' : 'bg-amber-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile steps */}
          <div className="md:hidden mb-8">
            <div className="flex justify-between items-center mb-4">
              <button 
                onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
                className="p-2 rounded-full bg-amber-50 text-amber-600 disabled:opacity-50"
                disabled={activeStep === 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </button>
              <div className="text-center">
                <span className="font-medium text-gray-900">Step {activeStep + 1}: {steps[activeStep].title}</span>
              </div>
              <button 
                onClick={() => setActiveStep(prev => Math.min(steps.length - 1, prev + 1))}
                className="p-2 rounded-full bg-amber-50 text-amber-600 disabled:opacity-50"
                disabled={activeStep === steps.length - 1}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            <div className="bg-gray-200 h-1 w-full rounded-full">
              <div 
                className="bg-amber-600 h-1 rounded-full transition-all duration-300"
                style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Active step card */}
          <Card className="border-amber-200 bg-white shadow-md">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                <div className="bg-amber-50 p-4 rounded-full">
                  {steps[activeStep].icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Step {activeStep + 1}: {steps[activeStep].title}
                  </h3>
                  <p className="text-gray-600">{steps[activeStep].description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Navigation buttons */}
          <div className="flex justify-between mt-6">
            <button 
              onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
              className={`flex items-center text-amber-600 font-medium ${activeStep === 0 ? 'invisible' : ''}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Previous Step
            </button>
            <button 
              onClick={() => setActiveStep(prev => Math.min(steps.length - 1, prev + 1))}
              className={`flex items-center text-amber-600 font-medium ${activeStep === steps.length - 1 ? 'invisible' : ''}`}
            >
              Next Step
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        <div className="mt-12 bg-amber-50 p-8 rounded-lg max-w-3xl mx-auto">
          <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">Ready to Begin Your Journey?</h3>
          <p className="text-gray-600 text-center mb-6">
            Taking the first step can be the hardest part. I'm here to make the process as comfortable and straightforward as possible.
          </p>
          <div className="flex justify-center">
            <AppointmentWidget />
          </div>
        </div>
      </div>
    </section>
  );
}
