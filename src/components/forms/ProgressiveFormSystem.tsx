import { useState, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { AlertCircle, CheckCircle, ArrowLeft, Send } from "lucide-react";
import { CSSAnimations } from "@/services/customAnalytics";

// Schemas for each step
const step1Schema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
});

const step2Schema = z.object({
  phone: z.string().optional(),
  preferredContact: z.enum(["email", "phone"]),
});

const step3Schema = z.object({
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

const step4Schema = z.object({
  consent: z.boolean().refine(val => val === true, { message: "You must consent to the terms" }),
});

const formSchema = step1Schema.merge(step2Schema).merge(step3Schema).merge(step4Schema);

type FormData = z.infer<typeof formSchema>;

const formSteps = [
  { id: 1, title: "Personal Information", fields: ["fullName", "email"], schema: step1Schema },
  { id: 2, title: "Contact Preferences", fields: ["phone", "preferredContact"], schema: step2Schema },
  { id: 3, title: "Your Needs", fields: ["service", "message"], schema: step3Schema },
  { id: 4, title: "Consent & Submit", fields: ["consent"], schema: step4Schema },
];

export default function ProgressiveFormSystem() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const currentSchema = formSteps[currentStep - 1].schema;

  const {
    control,
    trigger,
    handleSubmit,
    formState: { errors, isValid },
    watch
  } = useForm<FormData>({
    resolver: zodResolver(currentSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      preferredContact: "email",
      service: "",
      message: "",
      consent: false
    }
  });

  const progress = useMemo(() => {
    return (currentStep / formSteps.length) * 100;
  }, [currentStep]);

  const handleNext = async () => {
    const fieldsToValidate = formSteps[currentStep - 1].fields as (keyof FormData)[];
    const isValidStep = await trigger(fieldsToValidate);
    if (isValidStep) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(1, prev - 1));
  };

  const onSubmit = async (data: FormData) => {
    setFormStatus("submitting");
    setSubmissionError(null);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      const response = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to submit form. Please try again.");
      }
      
      setFormStatus("success");
    } catch (error) {
      setFormStatus("error");
      setSubmissionError(error instanceof Error ? error.message : "An unknown error occurred.");
    }
  };

  if (formStatus === "success") {
    return (
      <Card className="w-full max-w-lg mx-auto">
        <CardContent className="p-8 text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold">Thank You!</h3>
          <p className="text-gray-600 mt-2">
            Your information has been submitted successfully. We will be in touch shortly.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-lg mx-auto overflow-hidden">
      <CardHeader className="p-6 bg-gray-50 border-b">
        <CardTitle>Client Intake Form</CardTitle>
        <CardDescription>
          Step {currentStep} of {formSteps.length}: {formSteps[currentStep - 1].title}
        </CardDescription>
        <Progress value={progress} className="mt-2" />
      </CardHeader>
      
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="p-6">
          <div className={CSSAnimations.fadeIn}>
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Controller
                    name="fullName"
                    control={control}
                    render={({ field }) => (
                      <Input id="fullName" placeholder="John Doe" {...field} />
                    )}
                  />
                  {errors.fullName && <p className="text-sm text-red-500">{errors.fullName.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                      <Input id="email" type="email" placeholder="john@example.com" {...field} />
                    )}
                  />
                  {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
                </div>
              </div>
            )}
            
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number (Optional)</Label>
                   <Controller
                    name="phone"
                    control={control}
                    render={({ field }) => (
                      <Input id="phone" type="tel" placeholder="(123) 456-7890" {...field} />
                    )}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Preferred Contact Method</Label>
                  <Controller
                    name="preferredContact"
                    control={control}
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a method" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="email">Email</SelectItem>
                          <SelectItem value="phone">Phone</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Which service are you interested in?</Label>
                  <Controller
                    name="service"
                    control={control}
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="individual">Individual Therapy</SelectItem>
                          <SelectItem value="couples">Couples Therapy</SelectItem>
                          <SelectItem value="transgender">Transgender Care</SelectItem>
                          <SelectItem value="depression">Depression/Anxiety</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.service && <p className="text-sm text-red-500">{errors.service.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Briefly describe what you're looking for</Label>
                  <Controller
                    name="message"
                    control={control}
                    render={({ field }) => (
                      <Textarea id="message" placeholder="I'm seeking help with..." {...field} />
                    )}
                  />
                  {errors.message && <p className="text-sm text-red-500">{errors.message.message}</p>}
                </div>
              </div>
            )}
            
            {currentStep === 4 && (
              <div className="space-y-4">
                <div className="flex items-start space-x-2">
                  <Controller
                    name="consent"
                    control={control}
                    render={({ field }) => (
                      <Checkbox id="consent" checked={field.value} onCheckedChange={field.onChange} />
                    )}
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label htmlFor="consent" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      I acknowledge and consent to the terms of service and privacy policy.
                    </label>
                  </div>
                </div>
                {errors.consent && <p className="text-sm text-red-500">{errors.consent.message}</p>}
                {submissionError && (
                  <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-md">
                    <AlertCircle className="w-4 h-4" />
                    <span>{submissionError}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="p-6 bg-gray-50 border-t flex justify-between">
          {currentStep > 1 ? (
            <Button type="button" variant="outline" onClick={handleBack} disabled={formStatus === 'submitting'}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          ) : <div></div>}
          
          {currentStep < formSteps.length ? (
            <Button type="button" onClick={handleNext}>
              Next
            </Button>
          ) : (
            <Button type="submit" disabled={formStatus === 'submitting'}>
              {formStatus === 'submitting' ? "Submitting..." : "Submit"}
              {formStatus !== 'submitting' && <Send className="w-4 h-4 ml-2" />}
            </Button>
          )}
        </CardFooter>
      </form>
    </Card>
  );
}