
import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, AlertCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { announce } from "@/lib/accessibility";

// Types for validation rules
export type ValidationRule = {
  test: (value: string) => boolean;
  message: string;
  level?: 'error' | 'warning' | 'info';
};

// Types for validation state
export type ValidationState = {
  isValid: boolean;
  message: string;
  level: 'error' | 'warning' | 'info' | 'success';
};

// Props for validated input component
interface ValidatedInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  validationRules?: ValidationRule[];
  showValidationIcon?: boolean;
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
  announceValidation?: boolean;
  helpText?: string;
  containerClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
  errorClassName?: string;
  successClassName?: string;
  warningClassName?: string;
  infoClassName?: string;
}

export function ValidatedInput({
  label,
  validationRules = [],
  showValidationIcon = true,
  validateOnChange = true,
  validateOnBlur = true,
  announceValidation = true,
  helpText,
  containerClassName,
  labelClassName,
  inputClassName,
  errorClassName,
  successClassName,
  warningClassName,
  infoClassName,
  id,
  required,
  ...props
}: ValidatedInputProps) {
  const [value, setValue] = useState(props.value?.toString() || '');
  const [touched, setTouched] = useState(false);
  const [validation, setValidation] = useState<ValidationState>({
    isValid: true,
    message: '',
    level: 'success'
  });
  
  // Generate a unique ID if not provided
  const inputId = id || `input-${label.toLowerCase().replace(/\s+/g, '-')}`;
  const errorId = `${inputId}-error`;
  
  // Validate the input value
  const validateInput = (inputValue: string) => {
    // If no validation rules, consider it valid
    if (validationRules.length === 0) {
      return {
        isValid: true,
        message: '',
        level: 'success' as const
      };
    }
    
    // Check required field
    if (required && !inputValue) {
      return {
        isValid: false,
        message: `${label} is required`,
        level: 'error' as const
      };
    }
    
    // Check against validation rules
    for (const rule of validationRules) {
      if (!rule.test(inputValue)) {
        return {
          isValid: false,
          message: rule.message,
          level: rule.level || 'error' as const
        };
      }
    }
    
    // All validation passed
    return {
      isValid: true,
      message: 'Validation passed',
      level: 'success' as const
    };
  };
  
  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    
    if (validateOnChange && touched) {
      const validationResult = validateInput(newValue);
      setValidation(validationResult);
      
      // Announce validation result for screen readers
      if (announceValidation && validationResult.message && !validationResult.isValid) {
        announce(validationResult.message, validationResult.level === 'error' ? 'assertive' : 'polite');
      }
    }
    
    // Call the original onChange handler if provided
    if (props.onChange) {
      props.onChange(e);
    }
  };
  
  // Handle input blur
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setTouched(true);
    
    if (validateOnBlur) {
      const validationResult = validateInput(value);
      setValidation(validationResult);
      
      // Announce validation result for screen readers
      if (announceValidation && validationResult.message && !validationResult.isValid) {
        announce(validationResult.message, validationResult.level === 'error' ? 'assertive' : 'polite');
      }
    }
    
    // Call the original onBlur handler if provided
    if (props.onBlur) {
      props.onBlur(e);
    }
  };
  
  // Update validation when value changes externally
  useEffect(() => {
    if (props.value !== undefined && props.value.toString() !== value) {
      setValue(props.value.toString());
      if (touched && (validateOnChange || validateOnBlur)) {
        setValidation(validateInput(props.value.toString()));
      }
    }
  }, [props.value]);
  
  // Determine the border color based on validation state
  const getBorderClass = () => {
    if (!touched) return '';
    
    switch (validation.level) {
      case 'error':
        return 'border-red-500 focus:ring-red-500';
      case 'warning':
        return 'border-yellow-500 focus:ring-yellow-500';
      case 'info':
        return 'border-blue-500 focus:ring-blue-500';
      case 'success':
        return validation.message ? 'border-green-500 focus:ring-green-500' : '';
      default:
        return '';
    }
  };
  
  // Determine the icon based on validation state
  const getValidationIcon = () => {
    if (!touched || !showValidationIcon) return null;
    
    switch (validation.level) {
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      case 'warning':
        return <Info className="h-5 w-5 text-yellow-500" />;
      case 'info':
        return <Info className="h-5 w-5 text-blue-500" />;
      case 'success':
        return validation.message ? <CheckCircle className="h-5 w-5 text-green-500" /> : null;
      default:
        return null;
    }
  };
  
  // Determine the message class based on validation level
  const getMessageClass = () => {
    switch (validation.level) {
      case 'error':
        return cn('text-sm text-red-500', errorClassName);
      case 'warning':
        return cn('text-sm text-yellow-500', warningClassName);
      case 'info':
        return cn('text-sm text-blue-500', infoClassName);
      case 'success':
        return cn('text-sm text-green-500', successClassName);
      default:
        return 'text-sm text-gray-500';
    }
  };

  return (
    <div className={cn('space-y-2', containerClassName)}>
      <Label 
        htmlFor={inputId}
        className={cn(labelClassName)}
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      
      <div className="relative">
        <Input
          id={inputId}
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          className={cn(
            getBorderClass(),
            showValidationIcon && 'pr-10',
            inputClassName
          )}
          aria-invalid={!validation.isValid}
          aria-describedby={!validation.isValid ? errorId : undefined}
          required={required}
          {...props}
        />
        
        {showValidationIcon && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            {getValidationIcon()}
          </div>
        )}
      </div>
      
      {/* Help text */}
      {helpText && !validation.message && (
        <p className="text-sm text-gray-500">{helpText}</p>
      )}
      
      {/* Validation message */}
      {touched && validation.message && (
        <p id={errorId} className={getMessageClass()}>
          {validation.message}
        </p>
      )}
    </div>
  );
}

// Props for validated textarea component
interface ValidatedTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  validationRules?: ValidationRule[];
  showValidationIcon?: boolean;
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
  announceValidation?: boolean;
  helpText?: string;
  containerClassName?: string;
  labelClassName?: string;
  textareaClassName?: string;
  errorClassName?: string;
  successClassName?: string;
  warningClassName?: string;
  infoClassName?: string;
}

export function ValidatedTextarea({
  label,
  validationRules = [],
  showValidationIcon = true,
  validateOnChange = true,
  validateOnBlur = true,
  announceValidation = true,
  helpText,
  containerClassName,
  labelClassName,
  textareaClassName,
  errorClassName,
  successClassName,
  warningClassName,
  infoClassName,
  id,
  required,
  ...props
}: ValidatedTextareaProps) {
  const [value, setValue] = useState(props.value?.toString() || '');
  const [touched, setTouched] = useState(false);
  const [validation, setValidation] = useState<ValidationState>({
    isValid: true,
    message: '',
    level: 'success'
  });
  
  // Generate a unique ID if not provided
  const textareaId = id || `textarea-${label.toLowerCase().replace(/\s+/g, '-')}`;
  const errorId = `${textareaId}-error`;
  
  // Validate the textarea value
  const validateTextarea = (textareaValue: string) => {
    // If no validation rules, consider it valid
    if (validationRules.length === 0) {
      return {
        isValid: true,
        message: '',
        level: 'success' as const
      };
    }
    
    // Check required field
    if (required && !textareaValue) {
      return {
        isValid: false,
        message: `${label} is required`,
        level: 'error' as const
      };
    }
    
    // Check against validation rules
    for (const rule of validationRules) {
      if (!rule.test(textareaValue)) {
        return {
          isValid: false,
          message: rule.message,
          level: rule.level || 'error' as const
        };
      }
    }
    
    // All validation passed
    return {
      isValid: true,
      message: 'Validation passed',
      level: 'success' as const
    };
  };
  
  // Handle textarea change
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    
    if (validateOnChange && touched) {
      const validationResult = validateTextarea(newValue);
      setValidation(validationResult);
      
      // Announce validation result for screen readers
      if (announceValidation && validationResult.message && !validationResult.isValid) {
        announce(validationResult.message, validationResult.level === 'error' ? 'assertive' : 'polite');
      }
    }
    
    // Call the original onChange handler if provided
    if (props.onChange) {
      props.onChange(e);
    }
  };
  
  // Handle textarea blur
  const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    setTouched(true);
    
    if (validateOnBlur) {
      const validationResult = validateTextarea(value);
      setValidation(validationResult);
      
      // Announce validation result for screen readers
      if (announceValidation && validationResult.message && !validationResult.isValid) {
        announce(validationResult.message, validationResult.level === 'error' ? 'assertive' : 'polite');
      }
    }
    
    // Call the original onBlur handler if provided
    if (props.onBlur) {
      props.onBlur(e);
    }
  };
  
  // Update validation when value changes externally
  useEffect(() => {
    if (props.value !== undefined && props.value.toString() !== value) {
      setValue(props.value.toString());
      if (touched && (validateOnChange || validateOnBlur)) {
        setValidation(validateTextarea(props.value.toString()));
      }
    }
  }, [props.value]);
  
  // Determine the border color based on validation state
  const getBorderClass = () => {
    if (!touched) return '';
    
    switch (validation.level) {
      case 'error':
        return 'border-red-500 focus:ring-red-500';
      case 'warning':
        return 'border-yellow-500 focus:ring-yellow-500';
      case 'info':
        return 'border-blue-500 focus:ring-blue-500';
      case 'success':
        return validation.message ? 'border-green-500 focus:ring-green-500' : '';
      default:
        return '';
    }
  };
  
  // Determine the message class based on validation level
  const getMessageClass = () => {
    switch (validation.level) {
      case 'error':
        return cn('text-sm text-red-500', errorClassName);
      case 'warning':
        return cn('text-sm text-yellow-500', warningClassName);
      case 'info':
        return cn('text-sm text-blue-500', infoClassName);
      case 'success':
        return cn('text-sm text-green-500', successClassName);
      default:
        return 'text-sm text-gray-500';
    }
  };

  return (
    <div className={cn('space-y-2', containerClassName)}>
      <Label 
        htmlFor={textareaId}
        className={cn(labelClassName)}
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      
      <Textarea
        id={textareaId}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        className={cn(
          getBorderClass(),
          textareaClassName
        )}
        aria-invalid={!validation.isValid}
        aria-describedby={!validation.isValid ? errorId : undefined}
        required={required}
        {...props}
      />
      
      {/* Help text */}
      {helpText && !validation.message && (
        <p className="text-sm text-gray-500">{helpText}</p>
      )}
      
      {/* Validation message */}
      {touched && validation.message && (
        <p id={errorId} className={getMessageClass()}>
          {validation.message}
        </p>
      )}
    </div>
  );
}
