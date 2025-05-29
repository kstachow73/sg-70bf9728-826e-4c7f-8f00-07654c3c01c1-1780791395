
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle, 
  AlertCircle, 
  ArrowRight, 
  ArrowLeft, 
  Save, 
  Eye, 
  EyeOff,
  Lightbulb,
  Shield,
  Clock
} from "lucide-react";

const contactSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  preferredContact: z.enum(["email", "phone", "text"]),
  concerns: z.array(z.string()).min(1, "Please select at least one concern"),
  urgency: z.enum(["low", "medium", "high"]),
  previousTherapy: z.boolean(),
  insurance: z.string().optional(),
  additionalInfo: z.string().optional(),
  consent: z.boolean().refine(val => val === true, "You must agree to continue")
});

type FormData = z.infer<typeof contactSchema>;

interface FormStep {
  id: string;
  title: string;
  description: string;
  fields: (keyof FormData)[];
  validation?: (data: Partial<FormData>) => boolean;
}

const formSteps: FormStep[] = [
  {
    id: "personal",
    title: "Personal Information",
    description: "Let's start with your basic information",
    fields: ["firstName", "lastName", "email", "phone"],
    validation: (data) => !!(data.firstName && data.lastName && data.email && data.phone)
  },
  {
    id: "preferences",
    title: "Contact Preferences",
    description: "How would you like us to reach you?",
    fields: ["preferredContact"],
    validation: (data) => !!data.preferredContact
  },
  {
    id: "concerns",
    title: "Areas of Concern",
    description: "What brings you to therapy today?",
    fields: ["concerns", "urgency"],
    validation: (data) => !!(data.concerns?.length && data.urgency)
  },
  {
    id: "background",
    title: "Background Information",
    description: "Help us understand your therapy history",
    fields: ["previousTherapy", "insurance"],
    validation: (data) => data.previousTherapy !== undefined
  },
  {
    id: "additional",
    title: "Additional Information",
    description: "Anything else you'd like us to know?",
    fields: ["additionalInfo", "consent"],
    validation: (data) => !!data.consent
  }
];

const concernOptions = [
  "Depression", "Anxiety", "Stress Management", "Relationship Issues",
  "Trauma/PTSD", "Grief/Loss", "LGBTQ+ Support", "Life Transitions",
  "Self-Esteem", "Anger Management", "Addiction", "Other"
];

interface FieldValidationProps {
  field: keyof FormData;
  value: any;
  error?: string;
  isValid?: boolean;
}

const FieldValidation = ({ field, value, error, isValid }: FieldValidationProps) => {
  const [showValidation, setShowValidation] = useState(false);

  useEffect(() => {
    if (value) {
      setShowValidation(true);
    }
  }, [value]);

  if (!showValidation) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-2 mt-1"
    >
      {error ? (
        <>
          <AlertCircle className="w-4 h-4 text-red-500" />
          <span className="text-sm text-red-600">{error}</span>
        </>
      ) : isValid ? (
        <>
          <CheckCircle className="w-4 h-4 text-green-500" />
          <span className="text-sm text-green-600">Looks good!</span>
        </>
      ) : null}
    </motion.div>
  );
};

const SmartSuggestions = ({ field, value, onSuggestion }: {
  field: keyof FormData;
  value: string;
  onSuggestion: (suggestion: string) => void;
}) => {
  const [suggestions, setSuggestions] = useState<string[]>([]);

  useEffect(() => {
    if (field === "email" && value && !value.includes("@")) {
      const commonDomains = ["@gmail.com", "@yahoo.com", "@outlook.com", "@hotmail.com"];
      setSuggestions(commonDomains.map(domain => value + domain));
    } else if (field === "phone" && value) {
      const cleaned = value.replace(/\D/g, "");
      if (cleaned.length === 10) {
        const formatted = `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
        if (formatted !== value) {
          setSuggestions([formatted]);
        }
      }
    } else {
      setSuggestions([]);
    }
  }, [field, value]);

  if (suggestions.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      className="mt-2 space-y-1"
    >
      {suggestions.map((suggestion, index) => (
        <button
          key={index}
          type="button"
          onClick={() => onSuggestion(suggestion)}
          className="block w-full text-left px-3 py-2 text-sm bg-gray-50 hover:bg-gray-100 rounded border transition-colors"
        >
          <Lightbulb className="w-3 h-3 inline mr-2 text-yellow-500" />
          Did you mean: <span className="font-medium">{suggestion}</span>
        </button>
      ))}
    </motion.div>
  );
};

const AutoSave = ({ data, onSave }: { data: Partial<FormData>; onSave: (data: Partial<FormData>) => void }) => {
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (Object.keys(data).length > 0) {
        setIsSaving(true);
        onSave(data);
        setLastSaved(new Date());
        setTimeout(() => setIsSaving(false), 500);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [data, onSave]);

  return (
    <div className="flex items-center gap-2 text-xs text-gray-500">
      <Save className={`w-3 h-3 ${isSaving ? "animate-spin" : ""}`} />
      {isSaving ? (
        "Saving..."
      ) : lastSaved ? (
        `Saved ${lastSaved.toLocaleTimeString()}`
      ) : (
        "Auto-save enabled"
      )}
    </div>
  );
};

export default function ProgressiveFormSystem() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [formData, setFormData] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid },
    trigger
  } = useForm<FormData>({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
    defaultValues: formData
  });

  const watchedValues = watch();

  const currentStepData = formSteps[currentStep];
  const progress = ((currentStep + 1) / formSteps.length) * 100;

  const isStepValid = useCallback((stepIndex: number) => {
    const step = formSteps[stepIndex];
    return step.validation ? step.validation(watchedValues) : true;
  }, [watchedValues]);

  const nextStep = useCallback(async () => {
    const fieldsToValidate = currentStepData.fields;
    const isValid = await trigger(fieldsToValidate as any);
    
    if (isValid && currentStep < formSteps.length - 1) {
      setCompletedSteps(prev => [...new Set([...prev, currentStep])]);
      setCurrentStep(prev => prev + 1);
    }
  }, [currentStep, currentStepData.fields, trigger]);

  const prevStep = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  }, [currentStep]);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log("Form submitted:", data);
      alert("Form submitted successfully!");
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAutoSave = useCallback((data: Partial<FormData>) => {
    setFormData(data);
    localStorage.setItem("progressiveForm", JSON.stringify(data));
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("progressiveForm");
    if (saved) {
      try {
        const parsedData = JSON.parse(saved);
        setFormData(parsedData);
        Object.entries(parsedData).forEach(([key, value]) => {
          setValue(key as keyof FormData, value as any);
        });
      } catch (error) {
        console.error("Error parsing saved form data:", error);
      }
    }
  }, [setValue]);

  const renderField = (field: keyof FormData) => {
    const error = errors[field]?.message as string | undefined;
    const value = watchedValues[field];
    const isFieldValid = !error && value !== undefined && value !== null && value !== "";

    switch (field) {
      case "firstName":
      case "lastName":
        return (
          <div className="space-y-2">
            <Label htmlFor={field}>
              {field === "firstName" ? "First Name" : "Last Name"} *
            </Label>
            <Controller
              name={field}
              control={control}
              render={({ field: fieldProps }) => (
                <>
                  <Input
                    {...fieldProps}
                    id={field}
                    placeholder={`Enter your ${field === "firstName" ? "first" : "last"} name`}
                    className={error ? "border-red-500" : isFieldValid ? "border-green-500" : ""}
                  />
                  <FieldValidation field={field} value={value} error={error} isValid={isFieldValid} />
                </>
              )}
            />
          </div>
        );

      case "email":
        return (
          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Controller
              name="email"
              control={control}
              render={({ field: fieldProps }) => (
                <>
                  <Input
                    {...fieldProps}
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    className={error ? "border-red-500" : isFieldValid ? "border-green-500" : ""}
                  />
                  <SmartSuggestions
                    field="email"
                    value={fieldProps.value || ""}
                    onSuggestion={(suggestion) => setValue("email", suggestion)}
                  />
                  <FieldValidation field="email" value={value} error={error} isValid={isFieldValid} />
                </>
              )}
            />
          </div>
        );

      case "phone":
        return (
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Controller
              name="phone"
              control={control}
              render={({ field: fieldProps }) => (
                <>
                  <Input
                    {...fieldProps}
                    id="phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    className={error ? "border-red-500" : isFieldValid ? "border-green-500" : ""}
                  />
                  <SmartSuggestions
                    field="phone"
                    value={fieldProps.value || ""}
                    onSuggestion={(suggestion) => setValue("phone", suggestion)}
                  />
                  <FieldValidation field="phone" value={value} error={error} isValid={isFieldValid} />
                </>
              )}
            />
          </div>
        );

      case "preferredContact":
        return (
          <div className="space-y-2">
            <Label>Preferred Contact Method *</Label>
            <Controller
              name="preferredContact"
              control={control}
              render={({ field: fieldProps }) => (
                <RadioGroup
                  value={fieldProps.value}
                  onValueChange={fieldProps.onChange}
                  className="grid grid-cols-3 gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="email" id="email-contact" />
                    <Label htmlFor="email-contact">Email</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="phone" id="phone-contact" />
                    <Label htmlFor="phone-contact">Phone</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="text" id="text-contact" />
                    <Label htmlFor="text-contact">Text</Label>
                  </div>
                </RadioGroup>
              )}
            />
            <FieldValidation field="preferredContact" value={value} error={error} isValid={!!value} />
          </div>
        );

      case "concerns":
        return (
          <div className="space-y-2">
            <Label>Areas of Concern *</Label>
            <Controller
              name="concerns"
              control={control}
              render={({ field: fieldProps }) => (
                <div className="grid grid-cols-2 gap-2">
                  {concernOptions.map((concern) => (
                    <div key={concern} className="flex items-center space-x-2">
                      <Checkbox
                        id={concern}
                        checked={(fieldProps.value || []).includes(concern)}
                        onCheckedChange={(checked) => {
                          const current = fieldProps.value || [];
                          if (checked) {
                            fieldProps.onChange([...current, concern]);
                          } else {
                            fieldProps.onChange(current.filter((c: string) => c !== concern));
                          }
                        }}
                      />
                      <Label htmlFor={concern} className="text-sm">{concern}</Label>
                    </div>
                  ))}
                </div>
              )}
            />
            <FieldValidation field="concerns" value={value} error={error} isValid={Array.isArray(value) && value.length > 0} />
          </div>
        );

      case "urgency":
        return (
          <div className="space-y-2">
            <Label>How urgent is your need for therapy? *</Label>
            <Controller
              name="urgency"
              control={control}
              render={({ field: fieldProps }) => (
                <Select value={fieldProps.value} onValueChange={fieldProps.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select urgency level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low - I can wait a few weeks</SelectItem>
                    <SelectItem value="medium">Medium - I'd like to start within a week</SelectItem>
                    <SelectItem value="high">High - I need help as soon as possible</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            <FieldValidation field="urgency" value={value} error={error} isValid={!!value} />
          </div>
        );

      case "previousTherapy":
        return (
          <div className="space-y-2">
            <Label>Have you been in therapy before? *</Label>
            <Controller
              name="previousTherapy"
              control={control}
              render={({ field: fieldProps }) => (
                <RadioGroup
                  value={fieldProps.value !== undefined ? String(fieldProps.value) : undefined}
                  onValueChange={(value) => fieldProps.onChange(value === "true")}
                  className="flex gap-6"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="true" id="therapy-yes" />
                    <Label htmlFor="therapy-yes">Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="false" id="therapy-no" />
                    <Label htmlFor="therapy-no">No</Label>
                  </div>
                </RadioGroup>
              )}
            />
            <FieldValidation field="previousTherapy" value={value} error={error} isValid={typeof value === "boolean"} />
          </div>
        );

      case "insurance":
        return (
          <div className="space-y-2">
            <Label htmlFor="insurance">Insurance Provider (Optional)</Label>
            <Controller
              name="insurance"
              control={control}
              render={({ field: fieldProps }) => (
                <Input
                  {...fieldProps}
                  id="insurance"
                  placeholder="e.g., Blue Cross Blue Shield, Aetna, etc."
                />
              )}
            />
          </div>
        );

      case "additionalInfo":
        return (
          <div className="space-y-2">
            <Label htmlFor="additionalInfo">Additional Information (Optional)</Label>
            <Controller
              name="additionalInfo"
              control={control}
              render={({ field: fieldProps }) => (
                <Textarea
                  {...fieldProps}
                  id="additionalInfo"
                  placeholder="Is there anything else you'd like us to know?"
                  rows={4}
                />
              )}
            />
          </div>
        );

      case "consent":
        return (
          <div className="space-y-2">
            <Controller
              name="consent"
              control={control}
              render={({ field: fieldProps }) => (
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="consent"
                    checked={!!fieldProps.value}
                    onCheckedChange={fieldProps.onChange}
                  />
                  <Label htmlFor="consent" className="text-sm leading-relaxed">
                    I consent to being contacted by A Healthier You Counseling Center regarding my inquiry. 
                    I understand that this form is not a substitute for professional medical advice and that 
                    any information shared will be kept confidential in accordance with HIPAA regulations. *
                  </Label>
                </div>
              )}
            />
            <FieldValidation field="consent" value={value} error={error} isValid={!!value} />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-emerald-600" />
                Contact Form
              </CardTitle>
              <p className="text-sm text-gray-600 mt-1">
                Step {currentStep + 1} of {formSteps.length}: {currentStepData.title}
              </p>
            </div>
            <AutoSave data={watchedValues} onSave={handleAutoSave} />
          </div>
          
          <div className="space-y-2">
            <Progress value={progress} className="w-full" />
            <div className="flex justify-between text-xs text-gray-500">
              {formSteps.map((step, index) => (
                <span
                  key={step.id}
                  className={`${
                    index <= currentStep ? "text-emerald-600 font-medium" : ""
                  } ${completedSteps.includes(index) ? "text-green-600" : ""}`}
                >
                  {step.title}
                </span>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <div className="text-center mb-6">
                  <h3 className="text-lg font-semibold">{currentStepData.title}</h3>
                  <p className="text-gray-600">{currentStepData.description}</p>
                </div>

                {currentStepData.fields.map((field) => (
                  <div key={field}>
                    {renderField(field)}
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-between pt-6 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 0}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </Button>

              {currentStep === formSteps.length - 1 ? (
                <Button
                  type="submit"
                  disabled={!isValid || isSubmitting}
                  className="flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Form
                      <CheckCircle className="w-4 h-4" />
                    </>
                  )}
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={nextStep}
                  disabled={!isStepValid(currentStep)}
                  className="flex items-center gap-2"
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="mt-4 text-center">
        <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
          <Clock className="w-3 h-3" />
          <span>Form auto-saves your progress</span>
        </div>
      </div>
    </div>
  );
}
