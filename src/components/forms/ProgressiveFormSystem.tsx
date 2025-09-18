import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, ArrowLeft, ArrowRight, Save, AlertCircle } from 'lucide-react';

interface FormStep {
  id: string;
  title: string;
  description?: string;
  fields: FormField[];
}

interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'phone' | 'textarea' | 'select' | 'checkbox';
  required?: boolean;
  placeholder?: string;
  options?: string[];
  validation?: (value: any) => string | null;
}

interface ProgressiveFormSystemProps {
  steps: FormStep[];
  onSubmit: (data: Record<string, any>) => Promise<void>;
  onSave?: (data: Record<string, any>) => Promise<void>;
  className?: string;
}

export default function ProgressiveFormSystem({
  steps,
  onSubmit,
  onSave,
  className = ''
}: ProgressiveFormSystemProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // Auto-save functionality
  useEffect(() => {
    const saveTimeout = setTimeout(() => {
      if (onSave && Object.keys(formData).length > 0) {
        handleAutoSave();
      }
    }, 2000);

    return () => clearTimeout(saveTimeout);
  }, [formData]);

  const handleAutoSave = useCallback(async () => {
    if (!onSave || isSaving) return;
    
    try {
      setIsSaving(true);
      await onSave(formData);
    } catch (error) {
      console.error('Auto-save failed:', error);
    } finally {
      setIsSaving(false);
    }
  }, [formData, onSave, isSaving]);

  const validateField = useCallback((field: FormField, value: any): string | null => {
    if (field.required && (!value || value.toString().trim() === '')) {
      return `${field.label} is required`;
    }

    if (field.validation) {
      return field.validation(value);
    }

    if (field.type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        return 'Please enter a valid email address';
      }
    }

    if (field.type === 'phone' && value) {
      const phoneRegex = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;
      if (!phoneRegex.test(value)) {
        return 'Please enter a valid phone number';
      }
    }

    return null;
  }, []);

  const validateCurrentStep = useCallback((): boolean => {
    const currentStepData = steps[currentStep];
    const stepErrors: Record<string, string> = {};

    currentStepData.fields.forEach(field => {
      const error = validateField(field, formData[field.name]);
      if (error) {
        stepErrors[field.name] = error;
      }
    });

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }, [currentStep, steps, formData, validateField]);

  const handleFieldChange = useCallback((fieldName: string, value: any) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }));
    
    // Clear error when user starts typing
    if (errors[fieldName]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[fieldName];
        return newErrors;
      });
    }
  }, [errors]);

  const handleNext = useCallback(() => {
    if (validateCurrentStep()) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    }
  }, [validateCurrentStep, steps.length]);

  const handlePrevious = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateCurrentStep()) return;

    try {
      setIsSubmitting(true);
      await onSubmit(formData);
    } catch (error) {
      console.error('Form submission failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [validateCurrentStep, onSubmit, formData]);

  const renderField = useCallback((field: FormField) => {
    const value = formData[field.name] || '';
    const error = errors[field.name];

    const commonProps = {
      id: field.name,
      name: field.name,
      placeholder: field.placeholder,
      'aria-describedby': error ? `${field.name}-error` : undefined,
      'aria-invalid': !!error,
      className: error ? 'border-red-500 focus:border-red-500' : ''
    };

    const handleChange = (newValue: any) => {
      handleFieldChange(field.name, newValue);
    };

    switch (field.type) {
      case 'textarea':
        return (
          <Textarea
            {...commonProps}
            value={value}
            onChange={(e) => handleChange(e.target.value)}
            rows={4}
          />
        );
      
      case 'select':
        return (
          <select
            {...commonProps}
            value={value}
            onChange={(e) => handleChange(e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-sage-500 ${commonProps.className}`}
          >
            <option value="">Select an option</option>
            {field.options?.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        );
      
      case 'checkbox':
        return (
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              {...commonProps}
              checked={value}
              onChange={(e) => handleChange(e.target.checked)}
              className="h-4 w-4 text-sage-600 focus:ring-sage-500 border-gray-300 rounded"
            />
            <label htmlFor={field.name} className="text-sm text-gray-700">
              {field.label}
            </label>
          </div>
        );
      
      default:
        return (
          <Input
            {...commonProps}
            type={field.type}
            value={value}
            onChange={(e) => handleChange(e.target.value)}
          />
        );
    }
  }, [formData, errors, handleFieldChange]);

  const currentStepData = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <Card className={`max-w-2xl mx-auto ${className}`}>
      <CardHeader>
        <div className="flex items-center justify-between mb-4">
          <CardTitle className="text-2xl">
            {currentStepData.title}
          </CardTitle>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            {isSaving && (
              <div className="flex items-center space-x-1">
                <Save className="h-4 w-4 animate-spin" />
                <span>Saving...</span>
              </div>
            )}
            <span>Step {currentStep + 1} of {steps.length}</span>
          </div>
        </div>
        
        {/* Progress bar */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-sage-600 h-2 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        {currentStepData.description && (
          <p className="text-gray-600 mt-4">{currentStepData.description}</p>
        )}
      </CardHeader>
      
      <CardContent>
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
          {currentStepData.fields.map(field => (
            <div key={field.name} className="space-y-2">
              {field.type !== 'checkbox' && (
                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700">
                  {field.label}
                  {field.required && <span className="text-red-500 ml-1">*</span>}
                </label>
              )}
              
              {renderField(field)}
              
              {errors[field.name] && (
                <div 
                  id={`${field.name}-error`}
                  className="flex items-center space-x-1 text-sm text-red-600"
                >
                  <AlertCircle className="h-4 w-4" />
                  <span>{errors[field.name]}</span>
                </div>
              )}
            </div>
          ))}
          
          {/* Navigation buttons */}
          <div className="flex justify-between pt-6 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </Button>
            
            {isLastStep ? (
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center space-x-2 bg-sage-600 hover:bg-sage-700"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    <span>Submit</span>
                  </>
                )}
              </Button>
            ) : (
              <Button
                type="button"
                onClick={handleNext}
                className="flex items-center space-x-2 bg-sage-600 hover:bg-sage-700"
              >
                <span>Next</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}