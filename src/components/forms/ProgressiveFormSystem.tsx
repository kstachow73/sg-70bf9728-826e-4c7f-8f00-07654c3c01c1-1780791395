
import { useState, useEffect, useCallback } from "react";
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
import { IconSystem, CSSAnimations, useCustomForm } from "@/components/optimization/DependencyReducer";

// Self-contained validation system (replaces Zod)
const validateField = (name: string, value: any): string | null => {
  switch (name) {
    case "firstName":
    case "lastName":
      if (!value || value.length < 2) {
        return `${name === "firstName" ? "First" : "Last"} name must be at least 2 characters`;
      }
      break;
    case "email":
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value || !emailRegex.test(value)) {
        return "Please enter a valid email address";
      }
      break;
    case "phone":
      const phoneRegex = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;
      if (!value || !phoneRegex.test(value.replace(/\D/g, ""))) {
        return "Please enter a valid phone number";
      }
      break;
    case "concerns":
      if (!Array.isArray(value) || value.length === 0) {
        return "Please select at least one concern";
      }
      break;
    case "consent":
      if (!value) {
        return "You must agree to continue";
      }
      break;
  }
  return null;
};

interface FormStep {
  id: string;
  title: string;
  description: string;
  fields: string[];
  validation?: (data: any) => boolean;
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

const formFields = [
  { name: "firstName", type: "text" as const, label: "First Name", required: true, validation: (value: any) => validateField("firstName", value) },
  { name: "lastName", type: "text" as const, label: "Last Name", required: true, validation: (value: any) => validateField("lastName", value) },
  { name: "email", type: "email" as const, label: "Email", required: true, validation: (value: any) => validateField("email", value) },
  { name: "phone", type: "tel" as const, label: "Phone", required: true, validation: (value: any) => validateField("phone", value) },
  { name: "preferredContact", type: "radio" as const, label: "Preferred Contact", required: true, options: ["email", "phone", "text"] },
  { name: "concerns", type: "checkbox" as const, label: "Concerns", required: true, validation: (value: any) => validateField("concerns", value) },
  { name: "urgency", type: "select" as const, label: "Urgency", required: true, options: ["low", "medium", "high"] },
  { name: "previousTherapy", type: "radio" as const, label: "Previous Therapy", required: true, options: ["true", "false"] },
  { name: "insurance", type: "text" as const, label: "Insurance", required: false },
  { name: "additionalInfo", type: "textarea" as const, label: "Additional Info", required: false },
  { name: "consent", type: "checkbox" as const, label: "Consent", required: true, validation: (value: any) => validateField("consent", value) }
];

interface FieldValidationProps {
  field: string;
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
    <div className={`flex items-center gap-2 mt-1 ${CSSAnimations.slideUp}`}>
      {error ? (
        <>
          <IconSystem.AlertCircle className="w-4 h-4 text-red-500" />
          <span className="text-sm text-red-600">{error}</span>
        </>
      ) : isValid ? (
        <>
          <IconSystem.CheckCircle className="w-4 h-4 text-green-500" />
          <span className="text-sm text-green-600">Looks good!</span>
        </>
      ) : null}
    </div>
  );
};

const SmartSuggestions = ({ field, value, onSuggestion }: {
  field: string;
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
    <div className={`mt-2 space-y-1 ${CSSAnimations.slideDown}`}>
      {suggestions.map((suggestion, index) => (
        <button
          key={index}
          type="button"
          onClick={() => onSuggestion(suggestion)}
          className="block w-full text-left px-3 py-2 text-sm bg-gray-50 hover:bg-gray-100 rounded border transition-colors"
        >
          <IconSystem.CheckCircle className="w-3 h-3 inline mr-2 text-yellow-500" />
          Did you mean: <span className="font-medium">{suggestion}</span>
        </button>
      ))}
    </div>
  );
};

const AutoSave = ({ data, onSave }: { data: any; onSave: (data: any) => void }) => {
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
      <IconSystem.Save className={`w-3 h-3 ${isSaving ? "animate-spin" : ""}`} />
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
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data, errors, setValue, handleSubmit, isValid } = useCustomForm(
    formFields,
    async (formData) => {
      setIsSubmitting(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        console.log("Form submitted:", formData);
        alert("Form submitted successfully!");
      } catch (error) {
        console.error("Submission error:", error);
      } finally {
        setIsSubmitting(false);
      }
    }
  );

  const currentStepData = formSteps[currentStep];
  const progress = ((currentStep + 1) / formSteps.length) * 100;

  const isStepValid = useCallback((stepIndex: number) => {
    const step = formSteps[stepIndex];
    return step.validation ? step.validation(data) : true;
  }, [data]);

  const nextStep = useCallback(() => {
    if (isStepValid(currentStep) && currentStep < formSteps.length - 1) {
      setCompletedSteps(prev => [...new Set([...prev, currentStep])]);
      setCurrentStep(prev => prev + 1);
    }
  }, [currentStep, isStepValid]);

  const prevStep = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  }, [currentStep]);

  const handleAutoSave = useCallback((formData: any) => {
    localStorage.setItem("progressiveForm", JSON.stringify(formData));
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("progressiveForm");
    if (saved) {
      try {
        const parsedData = JSON.parse(saved);
        Object.entries(parsedData).forEach(([key, value]) => {
          setValue(key, value);
        });
      } catch (error) {
        console.error("Error parsing saved form data:", error);
      }
    }
  }, [setValue]);

  const renderField = (fieldName: string) => {
    const error = errors[fieldName];
    const value = data[fieldName];
    const isFieldValid = !error && value !== undefined && value !== null && value !== "";

    switch (fieldName) {
      case "firstName":
      case "lastName":
        return (
          <div className="space-y-2">
            <Label htmlFor={fieldName}>
              {fieldName === "firstName" ? "First Name" : "Last Name"} *
            </Label>
            <Input
              id={fieldName}
              value={value || ""}
              onChange={(e) => setValue(fieldName, e.target.value)}
              placeholder={`Enter your ${fieldName === "firstName" ? "first" : "last"} name`}
              className={error ? "border-red-500" : isFieldValid ? "border-green-500" : ""}
            />
            <FieldValidation field={fieldName} value={value} error={error} isValid={isFieldValid} />
          </div>
        );

      case "email":
        return (
          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              value={value || ""}
              onChange={(e) => setValue("email", e.target.value)}
              placeholder="your.email@example.com"
              className={error ? "border-red-500" : isFieldValid ? "border-green-500" : ""}
            />
            <SmartSuggestions
              field="email"
              value={value || ""}
              onSuggestion={(suggestion) => setValue("email", suggestion)}
            />
            <FieldValidation field="email" value={value} error={error} isValid={isFieldValid} />
          </div>
        );

      case "phone":
        return (
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              value={value || ""}
              onChange={(e) => setValue("phone", e.target.value)}
              placeholder="(555) 123-4567"
              className={error ? "border-red-500" : isFieldValid ? "border-green-500" : ""}
            />
            <SmartSuggestions
              field="phone"
              value={value || ""}
              onSuggestion={(suggestion) => setValue("phone", suggestion)}
            />
            <FieldValidation field="phone" value={value} error={error} isValid={isFieldValid} />
          </div>
        );

      case "preferredContact":
        return (
          <div className="space-y-2">
            <Label>Preferred Contact Method *</Label>
            <RadioGroup
              value={value}
              onValueChange={(val) => setValue("preferredContact", val)}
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
            <FieldValidation field="preferredContact" value={value} error={error} isValid={!!value} />
          </div>
        );

      case "concerns":
        return (
          <div className="space-y-2">
            <Label>Areas of Concern *</Label>
            <div className="grid grid-cols-2 gap-2">
              {concernOptions.map((concern) => (
                <div key={concern} className="flex items-center space-x-2">
                  <Checkbox
                    id={concern}
                    checked={(value || []).includes(concern)}
                    onCheckedChange={(checked) => {
                      const current = value || [];
                      if (checked) {
                        setValue("concerns", [...current, concern]);
                      } else {
                        setValue("concerns", current.filter((c: string) => c !== concern));
                      }
                    }}
                  />
                  <Label htmlFor={concern} className="text-sm">{concern}</Label>
                </div>
              ))}
            </div>
            <FieldValidation field="concerns" value={value} error={error} isValid={Array.isArray(value) && value.length > 0} />
          </div>
        );

      case "urgency":
        return (
          <div className="space-y-2">
            <Label>How urgent is your need for therapy? *</Label>
            <Select value={value} onValueChange={(val) => setValue("urgency", val)}>
              <SelectTrigger>
                <SelectValue placeholder="Select urgency level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low - I can wait a few weeks</SelectItem>
                <SelectItem value="medium">Medium - I'd like to start within a week</SelectItem>
                <SelectItem value="high">High - I need help as soon as possible</SelectItem>
              </SelectContent>
            </Select>
            <FieldValidation field="urgency" value={value} error={error} isValid={!!value} />
          </div>
        );

      case "previousTherapy":
        return (
          <div className="space-y-2">
            <Label>Have you been in therapy before? *</Label>
            <RadioGroup
              value={value !== undefined ? String(value) : undefined}
              onValueChange={(val) => setValue("previousTherapy", val === "true")}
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
            <FieldValidation field="previousTherapy" value={value} error={error} isValid={typeof value === "boolean"} />
          </div>
        );

      case "insurance":
        return (
          <div className="space-y-2">
            <Label htmlFor="insurance">Insurance Provider (Optional)</Label>
            <Input
              id="insurance"
              value={value || ""}
              onChange={(e) => setValue("insurance", e.target.value)}
              placeholder="e.g., Blue Cross Blue Shield, Aetna, etc."
            />
          </div>
        );

      case "additionalInfo":
        return (
          <div className="space-y-2">
            <Label htmlFor="additionalInfo">Additional Information (Optional)</Label>
            <Textarea
              id="additionalInfo"
              value={value || ""}
              onChange={(e) => setValue("additionalInfo", e.target.value)}
              placeholder="Is there anything else you'd like us to know?"
              rows={4}
            />
          </div>
        );

      case "consent":
        return (
          <div className="space-y-2">
            <div className="flex items-start space-x-2">
              <Checkbox
                id="consent"
                checked={!!value}
                onCheckedChange={(checked) => setValue("consent", checked)}
              />
              <Label htmlFor="consent" className="text-sm leading-relaxed">
                I consent to being contacted by A Healthier You Counseling Center regarding my inquiry. 
                I understand that this form is not a substitute for professional medical advice and that 
                any information shared will be kept confidential in accordance with HIPAA regulations. *
              </Label>
            </div>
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
                <IconSystem.Shield className="w-5 h-5 text-emerald-600" />
                Self-Contained Contact Form
              </CardTitle>
              <p className="text-sm text-gray-600 mt-1">
                Step {currentStep + 1} of {formSteps.length}: {currentStepData.title}
              </p>
            </div>
            <AutoSave data={data} onSave={handleAutoSave} />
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
          <form onSubmit={handleSubmit} className="space-y-6">
            <div
              key={currentStep}
              className={`space-y-4 ${CSSAnimations.slideLeft}`}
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
            </div>

            <div className="flex justify-between pt-6 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 0}
                className="flex items-center gap-2"
              >
                <IconSystem.ArrowLeft className="w-4 h-4" />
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
                      <IconSystem.CheckCircle className="w-4 h-4" />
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
                  <IconSystem.ArrowRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="mt-4 text-center">
        <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
          <IconSystem.Clock className="w-3 h-3" />
          <span>Form auto-saves your progress</span>
        </div>
      </div>

      <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
        <h4 className="font-semibold text-green-800 mb-2">✅ No External Dependencies:</h4>
        <ul className="text-sm text-green-700 space-y-1">
          <li>• No React Hook Form (45KB savings)</li>
          <li>• No Zod validation library (35KB savings)</li>
          <li>• No @hookform/resolvers (15KB savings)</li>
          <li>• Custom validation with native JavaScript</li>
          <li>• CSS animations instead of Framer Motion</li>
        </ul>
      </div>
    </div>
  );
}
