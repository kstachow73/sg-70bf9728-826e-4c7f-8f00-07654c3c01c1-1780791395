
"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, Phone, Video } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ClientOnly from "@/components/ClientOnly";

// Dynamically import analytics to prevent SSR issues
const loadAnalytics = async () => {
  const analytics = await import("@/lib/analytics").then(mod => mod.default);
  return analytics;
};

interface AppointmentType {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  duration: string;
  price: string;
}

const appointmentTypes: AppointmentType[] = [
  {
    id: "initial-consultation",
    title: "Initial Consultation",
    description: "First meeting to discuss your needs and goals",
    icon: <Phone className="h-5 w-5" />,
    duration: "30 min",
    price: "Free"
  },
  {
    id: "therapy-session",
    title: "Therapy Session",
    description: "One-on-one therapy session",
    icon: <Video className="h-5 w-5" />,
    duration: "50 min",
    price: "Insurance/Self-pay"
  },
  {
    id: "follow-up",
    title: "Follow-up Session",
    description: "Regular therapy session for existing clients",
    icon: <Calendar className="h-5 w-5" />,
    duration: "50 min",
    price: "Insurance/Self-pay"
  }
];

export default function EnhancedAppointmentWidget() {
  const [appointmentType, setAppointmentType] = useState<string>("");
  const { toast } = useToast();

  const handleAppointmentRequest = useCallback(async () => {
    if (!appointmentType) {
      toast({
        title: "Please Select Session Type",
        description: "Choose the type of appointment you'd like to schedule.",
        variant: "destructive",
      });
      return;
    }

    // Track the appointment request
    const analytics = await loadAnalytics();
    analytics.trackEvent("Appointment Request", {
      category: "Scheduling",
      action: "Appointment Request",
      label: appointmentType,
    });

    // Open scheduling portal
    window.open("https://portal.monarchtherapy.com/", "_blank");
  }, [appointmentType, toast]);

  return (
    <ClientOnly>
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Schedule Your Session</CardTitle>
          <CardDescription>
            Choose your preferred session type and schedule a time that works for you.
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Session Type</label>
              <Select value={appointmentType} onValueChange={setAppointmentType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select session type" />
                </SelectTrigger>
                <SelectContent>
                  {appointmentTypes.map((type) => (
                    <SelectItem key={type.id} value={type.id}>
                      <div className="flex items-center gap-2">
                        {type.icon}
                        <div>
                          <p className="font-medium">{type.title}</p>
                          <p className="text-xs text-gray-500">
                            {type.duration} • {type.price}
                          </p>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {appointmentType && (
              <div className="bg-amber-50 p-4 rounded-lg">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-amber-600 mt-1" />
                  <div>
                    <h4 className="font-medium text-amber-900">
                      What to Expect
                    </h4>
                    <p className="text-sm text-amber-800 mt-1">
                      {appointmentTypes.find(type => type.id === appointmentType)?.description}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
        
        <CardFooter>
          <Button 
            onClick={handleAppointmentRequest}
            className="w-full bg-amber-500 hover:bg-amber-600 text-white"
            disabled={!appointmentType}
          >
            <Calendar className="mr-2 h-4 w-4" />
            Schedule Now
          </Button>
        </CardFooter>
      </Card>
    </ClientOnly>
  );
}
