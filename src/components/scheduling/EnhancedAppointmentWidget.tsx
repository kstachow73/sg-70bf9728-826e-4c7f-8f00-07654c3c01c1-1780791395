
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { CalendarDays, Clock, Video, Phone, MapPin } from "lucide-react";
import AppointmentWidgetScript from "./AppointmentWidgetScript";
import { useToast } from "@/hooks/use-toast";
import analytics from "@/lib/analytics";

interface EnhancedAppointmentWidgetProps {
  therapistName?: string;
  therapistId?: string;
  defaultAppointmentType?: string;
  showCalendarIntegration?: boolean;
}

export default function EnhancedAppointmentWidget({
  therapistName = "Danielle Penson, LMSW",
  therapistId = "therapist-1",
  defaultAppointmentType = "initial-consultation",
  showCalendarIntegration = true,
}: EnhancedAppointmentWidgetProps) {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [appointmentType, setAppointmentType] = useState(defaultAppointmentType);
  const [appointmentMode, setAppointmentMode] = useState<"telehealth" | "phone" | "in-person">("telehealth");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [insuranceProvider, setInsuranceProvider] = useState("");
  const [isNewClient, setIsNewClient] = useState(true);
  const [preferredTimes, setPreferredTimes] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  // Available time slots
  const timeSlots = [
    "Morning (9am-12pm)",
    "Early Afternoon (12pm-2pm)",
    "Late Afternoon (2pm-5pm)",
    "Evening (5pm-7pm)",
  ];

  // Insurance providers
  const insuranceProviders = [
    "Blue Cross Blue Shield",
    "Blue Care Network",
    "Aetna",
    "Cigna",
    "United Healthcare",
    "Medicare",
    "Meridian",
    "Optum",
    "Beacon Health Options",
    "McLaren Health Plan",
    "Other",
    "Self-Pay",
  ];

  // Appointment types
  const appointmentTypes = [
    { id: "initial-consultation", name: "Initial Consultation (60 min)" },
    { id: "therapy-session", name: "Therapy Session (50 min)" },
    { id: "follow-up", name: "Follow-up Session (30 min)" },
    { id: "crisis-intervention", name: "Crisis Intervention (60 min)" },
  ];

  const handleTimeSlotToggle = (timeSlot: string) => {
    setPreferredTimes((current) =>
      current.includes(timeSlot)
        ? current.filter((t) => t !== timeSlot)
        : [...current, timeSlot]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Track the appointment request
    analytics.event({
      category: "Scheduling",
      action: "Appointment Request",
      label: appointmentType,
    });

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Appointment Request Sent",
        description: "We'll contact you shortly to confirm your appointment.",
      });

      // Reset form
      setDate(undefined);
      setPreferredTimes([]);
      setNotes("");
    }, 1500);
  };

  const handleDirectScheduling = () => {
    // Track the direct scheduling click
    analytics.event({
      category: "Scheduling",
      action: "Direct Scheduling Click",
      label: "External Calendar",
    });

    // Open the external scheduling system
    window.open("https://www.therapyportal.com/p/ahealthieryou/", "_blank");
  };

  useEffect(() => {
    // Track widget view
    analytics.event({
      category: "Scheduling",
      action: "Widget View",
      nonInteraction: true,
    });
  }, []);

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl">Schedule an Appointment</CardTitle>
        <CardDescription>
          Book your session with {therapistName} using your preferred method below.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="request-form">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="request-form" className="flex items-center">
              <CalendarDays className="h-4 w-4 mr-2" />
              Request Appointment
            </TabsTrigger>
            <TabsTrigger value="direct-scheduling" className="flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              Direct Scheduling
            </TabsTrigger>
          </TabsList>

          <TabsContent value="request-form">
            <form onSubmit={handleSubmit} className="space-y-6 pt-4">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="appointment-type">Appointment Type</Label>
                    <Select
                      value={appointmentType}
                      onValueChange={setAppointmentType}
                    >
                      <SelectTrigger id="appointment-type">
                        <SelectValue placeholder="Select appointment type" />
                      </SelectTrigger>
                      <SelectContent>
                        {appointmentTypes.map((type) => (
                          <SelectItem key={type.id} value={type.id}>
                            {type.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Appointment Mode</Label>
                    <div className="grid grid-cols-3 gap-2 mt-2">
                      <Button
                        type="button"
                        variant={appointmentMode === "telehealth" ? "default" : "outline"}
                        className="flex items-center justify-center"
                        onClick={() => setAppointmentMode("telehealth")}
                      >
                        <Video className="h-4 w-4 mr-2" />
                        Telehealth
                      </Button>
                      <Button
                        type="button"
                        variant={appointmentMode === "phone" ? "default" : "outline"}
                        className="flex items-center justify-center"
                        onClick={() => setAppointmentMode("phone")}
                      >
                        <Phone className="h-4 w-4 mr-2" />
                        Phone
                      </Button>
                      <Button
                        type="button"
                        variant={appointmentMode === "in-person" ? "default" : "outline"}
                        className="flex items-center justify-center"
                        onClick={() => setAppointmentMode("in-person")}
                      >
                        <MapPin className="h-4 w-4 mr-2" />
                        In-Person
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label>Preferred Date</Label>
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      className="border rounded-md p-3 mt-2"
                      disabled={(date) => {
                        // Disable weekends and past dates
                        const day = date.getDay();
                        const isPastDate = date < new Date(new Date().setHours(0, 0, 0, 0));
                        return day === 0 || day === 6 || isPastDate;
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label>Preferred Time Slots</Label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {timeSlots.map((slot) => (
                        <div key={slot} className="flex items-center space-x-2">
                          <Checkbox
                            id={`time-${slot}`}
                            checked={preferredTimes.includes(slot)}
                            onCheckedChange={() => handleTimeSlotToggle(slot)}
                          />
                          <Label htmlFor={`time-${slot}`} className="cursor-pointer">
                            {slot}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="insurance">Insurance Provider</Label>
                    <Select
                      value={insuranceProvider}
                      onValueChange={setInsuranceProvider}
                    >
                      <SelectTrigger id="insurance">
                        <SelectValue placeholder="Select your insurance" />
                      </SelectTrigger>
                      <SelectContent>
                        {insuranceProviders.map((provider) => (
                          <SelectItem key={provider} value={provider}>
                            {provider}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="notes">Additional Notes</Label>
                    <Input
                      id="notes"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any specific concerns or questions?"
                    />
                  </div>

                  <div className="flex items-center space-x-2 pt-2">
                    <Checkbox
                      id="new-client"
                      checked={isNewClient}
                      onCheckedChange={(checked) => setIsNewClient(checked as boolean)}
                    />
                    <Label htmlFor="new-client">I am a new client</Label>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Your phone number"
                    required
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Request Appointment"}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="direct-scheduling">
            <div className="pt-4 space-y-6">
              <p className="text-gray-600">
                Use our online scheduling system to book your appointment directly. You'll be able to see all available time slots and confirm your appointment instantly.
              </p>

              {showCalendarIntegration ? (
                <div className="border rounded-md p-4 h-[400px] flex items-center justify-center bg-gray-50">
                  <AppointmentWidgetScript />
                </div>
              ) : (
                <div className="text-center py-8">
                  <Button onClick={handleDirectScheduling} size="lg">
                    Open Scheduling Calendar
                  </Button>
                  <p className="text-sm text-gray-500 mt-2">
                    You'll be redirected to our secure scheduling system
                  </p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>

      <CardFooter className="flex flex-col space-y-2 items-start border-t pt-6">
        <p className="text-sm text-gray-500">
          <strong>Office Hours:</strong> Monday-Friday: 9am-7pm
        </p>
        <p className="text-sm text-gray-500">
          <strong>Location:</strong> 8469 S. Saginaw Street, Grand Blanc, MI 48439
        </p>
        <p className="text-sm text-gray-500">
          Need immediate assistance? Call us at (810) 771-7624
        </p>
      </CardFooter>
    </Card>
  );
}
