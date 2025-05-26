
import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, User, ArrowRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ServiceOption {
  id: string;
  name: string;
  description: string;
  duration: string;
  category: "anxiety" | "depression" | "lgbtq" | "general";
  simplePracticeId?: string;
}

interface SmartWidgetWrapperProps {
  clientData?: {
    preferredService?: string;
    symptoms?: string[];
    urgency?: "low" | "medium" | "high";
    previousVisit?: boolean;
  };
  onServiceSelect?: (service: ServiceOption) => void;
  showIntro?: boolean;
  autoScroll?: boolean;
}

const services: ServiceOption[] = [
  {
    id: "anxiety-treatment",
    name: "Anxiety Treatment",
    description: "Specialized therapy for anxiety disorders, panic attacks, and worry management",
    duration: "50 minutes",
    category: "anxiety",
    simplePracticeId: "anxiety"
  },
  {
    id: "depression-therapy",
    name: "Depression Therapy",
    description: "Evidence-based treatment for depression and mood disorders",
    duration: "50 minutes", 
    category: "depression",
    simplePracticeId: "depression"
  },
  {
    id: "lgbtq-affirming",
    name: "LGBTQ+ Affirming Care",
    description: "Culturally competent therapy for LGBTQ+ individuals and couples",
    duration: "50 minutes",
    category: "lgbtq",
    simplePracticeId: "lgbtq"
  },
  {
    id: "general-therapy",
    name: "General Mental Health",
    description: "Comprehensive therapy for various mental health concerns",
    duration: "50 minutes",
    category: "general",
    simplePracticeId: "general"
  }
];

export default function SmartWidgetWrapper({ 
  clientData, 
  onServiceSelect, 
  showIntro = true,
  autoScroll = true 
}: SmartWidgetWrapperProps) {
  const [selectedService, setSelectedService] = useState<ServiceOption | null>(null);
  const [showWidget, setShowWidget] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showGuidance, setShowGuidance] = useState(showIntro);
  const widgetRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const getRecommendedService = (): ServiceOption | null => {
    if (!clientData) return null;

    if (clientData.preferredService) {
      return services.find(s => s.id === clientData.preferredService) || null;
    }

    if (clientData.symptoms) {
      const anxietySymptoms = ["worry", "panic", "anxiety", "fear", "nervousness"];
      const depressionSymptoms = ["sad", "depression", "hopeless", "tired", "empty"];
      
      const hasAnxiety = clientData.symptoms.some(symptom => 
        anxietySymptoms.some(keyword => symptom.toLowerCase().includes(keyword))
      );
      
      const hasDepression = clientData.symptoms.some(symptom =>
        depressionSymptoms.some(keyword => symptom.toLowerCase().includes(keyword))
      );

      if (hasAnxiety) return services.find(s => s.category === "anxiety") || null;
      if (hasDepression) return services.find(s => s.category === "depression") || null;
    }

    return services.find(s => s.category === "general") || null;
  };

  const handleServiceSelection = async (service: ServiceOption) => {
    setIsLoading(true);
    setSelectedService(service);
    
    if (onServiceSelect) {
      onServiceSelect(service);
    }

    setTimeout(() => {
      setShowWidget(true);
      setIsLoading(false);
      
      if (autoScroll && widgetRef.current) {
        widgetRef.current.scrollIntoView({ 
          behavior: "smooth", 
          block: "start" 
        });
      }
    }, 1000);
  };

  const buildSimplePracticeUrl = (service: ServiceOption): string => {
    const baseUrl = "https://ahealthieryoucounselingcenter.clientsecure.me";
    const params = new URLSearchParams();
    
    if (service.simplePracticeId) {
      params.append("service", service.simplePracticeId);
    }
    
    if (clientData?.symptoms) {
      params.append("concern", clientData.symptoms.join(","));
    }
    
    params.append("zip", "48439");
    params.append("provider", "kevin-stachowiak");
    
    return `${baseUrl}?${params.toString()}`;
  };

  const recommendedService = getRecommendedService();

  useEffect(() => {
    if (recommendedService && clientData?.urgency === "high") {
      handleServiceSelection(recommendedService);
    }
  }, [recommendedService, clientData]);

  return (
    <div className="space-y-6">
      <AnimatePresence>
        {showGuidance && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-gradient-to-r from-sage-50 to-sage-100 p-6 rounded-lg border border-sage-200"
          >
            <div className="flex items-start gap-4">
              <div className="bg-sage-600 p-2 rounded-full">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-sage-900 mb-2">
                  Personalized Scheduling Assistant
                </h3>
                <p className="text-sage-700 mb-4">
                  Based on your responses, I'll help you find the most appropriate therapy service and schedule your appointment.
                </p>
                {recommendedService && (
                  <div className="bg-white p-3 rounded-md border border-sage-200">
                    <p className="text-sm text-sage-600 mb-1">Recommended for you:</p>
                    <p className="font-medium text-sage-900">{recommendedService.name}</p>
                  </div>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowGuidance(false)}
                  className="mt-3 text-sage-600 hover:text-sage-800"
                >
                  Continue to scheduling
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!showWidget && (
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service) => {
            const isRecommended = recommendedService?.id === service.id;
            
            return (
              <motion.div
                key={service.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card 
                  className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                    isRecommended 
                      ? "ring-2 ring-sage-500 bg-sage-50" 
                      : "hover:border-sage-300"
                  }`}
                  onClick={() => handleServiceSelection(service)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg">{service.name}</CardTitle>
                      {isRecommended && (
                        <Badge variant="secondary" className="bg-sage-100 text-sage-800">
                          Recommended
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {service.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        Grand Blanc, MI
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-1 text-sage-600">
                        <User className="h-4 w-4" />
                        <span className="text-sm">Kevin B. Stachowiak, LMSW</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-sage-500" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-8"
          >
            <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-lg shadow-md">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-sage-600"></div>
              <span className="text-sage-700">Loading your personalized scheduler...</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div ref={widgetRef}>
        <AnimatePresence>
          {showWidget && selectedService && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <div className="bg-sage-600 text-white p-4">
                <h3 className="font-semibold">Schedule Your Appointment</h3>
                <p className="text-sage-100 text-sm">
                  {selectedService.name} with Kevin B. Stachowiak, LMSW
                </p>
              </div>
              
              <div className="relative">
                <iframe
                  ref={iframeRef}
                  src={buildSimplePracticeUrl(selectedService)}
                  className="w-full h-[600px] border-0"
                  title="Schedule Appointment"
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                />
                
                <div className="absolute top-4 right-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setShowWidget(false);
                      setSelectedService(null);
                    }}
                    className="bg-white/90 backdrop-blur-sm"
                  >
                    Change Service
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
