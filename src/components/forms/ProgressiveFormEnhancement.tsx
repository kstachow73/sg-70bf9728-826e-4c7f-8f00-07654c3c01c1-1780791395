
import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, Eye, EyeOff } from 'lucide-react';

interface FormField {
  name: string;
  value: string;
  error?: string;
  touched: boolean;
  valid: boolean;
}

interface ProgressiveFormProps {
  onSubmit: (data: Record<string, string>) => Promise<void>;
  fields: Array<{
    name: string;
    label: string;
    type: string;
    required?: boolean;
    validation?: (value: string) => string | null;
    placeholder?: string;
  }>;
  submitText?: string;
  className?: string;
}

export default function ProgressiveFormEnhancement({
  onSubmit,
  fields,
  submitText = 'Submit',
  className = ''
}: ProgressiveFormProps) {
  const [formData, setFormData] = useState<Record<string, FormField>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});

  // Initialize form data
  useEffect(() => {
    const initialData: Record<string, FormField> = {};
    fields.forEach(field => {
      initialData[field.name] = {
        name: field.name,
        value: '',
        touched: false,
        valid: !field.required
      };
    });
    setFormData(initialData);
  }, [fields]);

  // Real-time validation
  const validateField = useCallback((fieldName: string, value: string) => {
    const field = fields.find(f => f.name === fieldName);
    if (!field) return null;

    // Required field validation
    if (field.required && !value.trim()) {
      return `${field.label} is required`;
    }

    // Custom validation
    if (field.validation && value.trim()) {
      return field.validation(value);
    }

    // Built-in validations
    if (field.type === 'email' && value.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        return 'Please enter a valid email address';
      }
    }

    if (field.type === 'tel' && value.trim()) {
      const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
      if (!phoneRegex.test(value.replace(/\D/g, ''))) {
        return 'Please enter a valid phone number';
      }
    }

    return null;
  }, [fields]);

  // Handle input change with real-time validation
  const handleInputChange = useCallback((fieldName: string, value: string) => {
    const error = validateField(fieldName, value);
    
    setFormData(prev => ({
      ...prev,
      [fieldName]: {
        ...prev[fieldName],
        value,
        error: error || undefined,
        valid: !error,
        touched: true
      }
    }));
  }, [validateField]);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const updatedFormData = { ...formData };
    let hasErrors = false;

    Object.keys(updatedFormData).forEach(fieldName => {
      const error = validateField(fieldName, updatedFormData[fieldName].value);
      updatedFormData[fieldName] = {
        ...updatedFormData[fieldName],
        error: error || undefined,
        valid: !error,
        touched: true
      };
      if (error) hasErrors = true;
    });

    setFormData(updatedFormData);

    if (hasErrors) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const submitData: Record<string, string> = {};
      Object.keys(formData).forEach(key => {
        submitData[key] = formData[key].value;
      });

      await onSubmit(submitData);
      setSubmitStatus('success');
      
      // Reset form after successful submission
      setTimeout(() => {
        const resetData = { ...formData };
        Object.keys(resetData).forEach(key => {
          resetData[key] = {
            ...resetData[key],
            value: '',
            error: undefined,
            touched: false,
            valid: !fields.find(f => f.name === key)?.required
          };
        });
        setFormData(resetData);
        setSubmitStatus('idle');
      }, 2000);

    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Toggle password visibility
  const togglePasswordVisibility = (fieldName: string) => {
    setShowPasswords(prev => ({
      ...prev,
      [fieldName]: !prev[fieldName]
    }));
  };

  // Calculate form completion percentage
  const completionPercentage = Object.values(formData).reduce((acc, field) => {
    return acc + (field.valid && field.value ? 1 : 0);
  }, 0) / Object.keys(formData).length * 100;

  return (
    <div className={`progressive-form ${className}`}>
      {/* Progress indicator */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Form Progress</span>
          <span className="text-sm text-gray-500">{Math.round(completionPercentage)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-sage-600 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${completionPercentage}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {fields.map((field) => {
          const fieldData = formData[field.name];
          if (!fieldData) return null;

          const isPassword = field.type === 'password';
          const showPassword = showPasswords[field.name];

          return (
            <div key={field.name} className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              
              <div className="relative">
                <input
                  type={isPassword && showPassword ? 'text' : field.type}
                  value={fieldData.value}
                  onChange={(e) => handleInputChange(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  className={`w-full px-4 py-3 border-2 rounded-lg transition-all duration-200 pr-12 ${
                    fieldData.error && fieldData.touched
                      ? 'border-red-300 focus:border-red-500'
                      : fieldData.valid && fieldData.touched
                        ? 'border-green-300 focus:border-green-500'
                        : 'border-gray-200 focus:border-sage-500'
                  } focus:outline-none focus:ring-0`}
                />
                
                {/* Field status indicator */}
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                  {isPassword && (
                    <button
                      type="button"
                      onClick={() => togglePasswordVisibility(field.name)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  )}
                  
                  {fieldData.touched && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    >
                      {fieldData.valid ? (
                        <CheckCircle className="text-green-500" size={20} />
                      ) : (
                        <AlertCircle className="text-red-500" size={20} />
                      )}
                    </motion.div>
                  )}
                </div>
              </div>
              
              {/* Error message */}
              <AnimatePresence>
                {fieldData.error && fieldData.touched && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-red-500 text-sm mt-1 flex items-center"
                  >
                    <AlertCircle size={16} className="mr-1" />
                    {fieldData.error}
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Success message */}
              <AnimatePresence>
                {fieldData.valid && fieldData.touched && fieldData.value && !fieldData.error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-green-500 text-sm mt-1 flex items-center"
                  >
                    <CheckCircle size={16} className="mr-1" />
                    Looks good!
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {/* Submit button */}
        <motion.button
          type="submit"
          disabled={isSubmitting || Object.values(formData).some(field => !field.valid)}
          className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
            isSubmitting || Object.values(formData).some(field => !field.valid)
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-sage-600 text-white hover:bg-sage-700 focus:bg-sage-700'
          } focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2`}
          whileHover={!isSubmitting ? { scale: 1.02 } : {}}
          whileTap={!isSubmitting ? { scale: 0.98 } : {}}
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center">
              <motion.div
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              />
              Submitting...
            </div>
          ) : (
            submitText
          )}
        </motion.button>

        {/* Status messages */}
        <AnimatePresence>
          {submitStatus === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center"
            >
              <CheckCircle className="text-green-500 mr-3" size={20} />
              <span className="text-green-700">Form submitted successfully!</span>
            </motion.div>
          )}
          
          {submitStatus === 'error' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center"
            >
              <AlertCircle className="text-red-500 mr-3" size={20} />
              <span className="text-red-700">Please fix the errors above and try again.</span>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}

// Hook for progressive form enhancement
export const useProgressiveForm = (fields: any[]) => {
  const [formState, setFormState] = useState<Record<string, FormField>>({});

  useEffect(() => {
    const initialState: Record<string, FormField> = {};
    fields.forEach(field => {
      initialState[field.name] = {
        name: field.name,
        value: '',
        touched: false,
        valid: !field.required
      };
    });
    setFormState(initialState);
  }, [fields]);

  return {
    formState,
    setFormState,
    isValid: Object.values(formState).every(field => field.valid),
    completionPercentage: Object.values(formState).reduce((acc, field) => {
      return acc + (field.valid && field.value ? 1 : 0);
    }, 0) / Object.keys(formState).length * 100
  };
};
