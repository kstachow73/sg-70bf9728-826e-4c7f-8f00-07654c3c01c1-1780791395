
"use client";

import React, { useState, useEffect } from "react";
import Chatbot from "react-chatbot-kit";
import "react-chatbot-kit/build/main.css";
import config from "./config";
import MessageParser from "./MessageParser";
import ActionProvider from "./ActionProvider";
import { Button } from "@/components/ui/button";
import { MessageCircle, X, Shield, User, Mail, Phone, Calendar, ArrowRight, CheckCircle, AlertCircle, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trackEvent } from "@/lib/analytics";
import Link from "next/link";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";

const ChatbotComponent = () => {
  const [showBot, setShowBot] = useState(false);
  const [consentGiven, setConsentGiven] = useState(false);
  const [showContactForm, setShowContactForm] = useState(true);
  const [contactInfo, setContactInfo] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    preferredContact: "email",
    insuranceProvider: "",
    appointmentType: "",
    concernLevel: "",
    concernDuration: ""
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [autoResponseSent, setAutoResponseSent] = useState(false);
  const [notificationSent, setNotificationSent] = useState(false);
  const [showFAQs, setShowFAQs] = useState(false);
  const [showScheduleOptions, setShowScheduleOptions] = useState(false);
  const [showInsuranceVerification, setShowInsuranceVerification] = useState(false);
  const [showSymptomAssessment, setShowSymptomAssessment] = useState(false);
  const [assessmentStep, setAssessmentStep] = useState(1);
  const [assessmentScore, setAssessmentScore] = useState(0);
  const [showAssessmentResults, setShowAssessmentResults] = useState(false);
  const [showAppointmentTypeSelection, setShowAppointmentTypeSelection] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [lastInteraction, setLastInteraction] = useState(Date.now());
  const [showReminderMessage, setShowReminderMessage] = useState(false);

  // Common FAQs that will be sent as an automated text
  const commonFAQs = [
    {
      question: "What insurances do you accept?",
      answer: "We accept most major insurance plans including Blue Cross Blue Shield, Blue Care Network, Aetna, Cigna, United Healthcare, Medicare, and more."
    },
    {
      question: "Do you offer telehealth sessions?",
      answer: "Yes, we offer secure, HIPAA-compliant telehealth sessions for clients throughout Michigan."
    },
    {
      question: "What are your office hours?",
      answer: "Monday-Friday: 9:00 AM - 5:00 PM, with some evening appointments available by request."
    },
    {
      question: "How long are therapy sessions?",
      answer: "Standard sessions are 50 minutes, with initial consultations typically lasting 60 minutes."
    },
    {
      question: "Do you provide letters for gender-affirming surgery?",
      answer: "Yes, we provide comprehensive evaluations and support letters for gender-affirming procedures following WPATH Standards of Care."
    },
    {
      question: "What is your cancellation policy?",
      answer: "We require 24 hours notice for cancellations to avoid a late cancellation fee."
    },
    {
      question: "How do I schedule my first appointment?",
      answer: "You can schedule through our online portal, by calling (866) 227-2708, or by replying to this message."
    }
  ];

  // Insurance providers list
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
    "Other/Not Listed",
    "I don't have insurance"
  ];

  // Appointment types
  const appointmentTypes = [
    { id: "individual", label: "Individual Therapy", description: "One-on-one sessions focused on your personal goals" },
    { id: "telehealth", label: "Telehealth Session", description: "Virtual therapy from the comfort of your home" },
    { id: "transgender", label: "Gender-Affirming Care", description: "Supportive therapy for gender identity exploration" },
    { id: "depression", label: "Depression & Anxiety", description: "Specialized treatment for mood and anxiety disorders" },
    { id: "consultation", label: "Initial Consultation", description: "First-time meeting to discuss your needs" }
  ];

  // Assessment questions
  const assessmentQuestions = [
    {
      question: "Over the past 2 weeks, how often have you felt down, depressed, or hopeless?",
      options: [
        { value: 0, label: "Not at all" },
        { value: 1, label: "Several days" },
        { value: 2, label: "More than half the days" },
        { value: 3, label: "Nearly every day" }
      ]
    },
    {
      question: "Over the past 2 weeks, how often have you felt nervous, anxious, or on edge?",
      options: [
        { value: 0, label: "Not at all" },
        { value: 1, label: "Several days" },
        { value: 2, label: "More than half the days" },
        { value: 3, label: "Nearly every day" }
      ]
    },
    {
      question: "How long have you been experiencing these feelings?",
      options: [
        { value: 1, label: "Less than 2 weeks" },
        { value: 2, label: "2-4 weeks" },
        { value: 3, label: "1-3 months" },
        { value: 4, label: "More than 3 months" }
      ]
    },
    {
      question: "How much are these feelings interfering with your daily life?",
      options: [
        { value: 0, label: "Not at all" },
        { value: 1, label: "A little bit" },
        { value: 2, label: "Moderately" },
        { value: 3, label: "Quite a lot" },
        { value: 4, label: "Extremely" }
      ]
    }
  ];

  // Reminder message timer
  useEffect(() => {
    const inactivityTimer = setInterval(() => {
      const now = Date.now();
      const inactiveTime = now - lastInteraction;
      
      // If chat is open, user has started but not completed the process, and has been inactive for 2 minutes
      if (showBot && !formSubmitted && !showThankYou && inactiveTime > 120000 && !showReminderMessage) {
        setShowReminderMessage(true);
        setUnreadMessages(prev => prev + 1);
      }
    }, 30000); // Check every 30 seconds
    
    return () => clearInterval(inactivityTimer);
  }, [showBot, formSubmitted, showThankYou, lastInteraction, showReminderMessage]);

  const toggleBot = () => {
    setShowBot(!showBot);
    setLastInteraction(Date.now());
    
    if (!showBot) {
      // Track chatbot open event
      trackEvent("Chatbot Opened", {
        category: "Engagement",
        action: "Chatbot Open"
      });
      setUnreadMessages(0);
    }
  };

  const handleConsentGiven = () => {
    setConsentGiven(true);
    setLastInteraction(Date.now());
    
    // Track consent given event
    trackEvent("Chatbot Consent Given", {
      category: "Engagement",
      action: "Consent Given"
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setContactInfo(prev => ({
      ...prev,
      [name]: value
    }));
    setLastInteraction(Date.now());
  };

  const handleRadioChange = (name: string, value: string) => {
    setContactInfo(prev => ({
      ...prev,
      [name]: value
    }));
    setLastInteraction(Date.now());
  };

  const handleContactFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLastInteraction(Date.now());
    
    // Store contact info in localStorage for demo purposes
    // In a real implementation, this would be sent to a CRM system
    if (typeof window !== "undefined") {
      localStorage.setItem("chatbot_contact", JSON.stringify(contactInfo));
      
      // Track event
      trackEvent("Chatbot Contact Form Submitted", {
        category: "Lead",
        action: "Chatbot Form Submit",
        label: contactInfo.message || "No message provided"
      });
      
      // Show appointment type selection after contact form
      setShowContactForm(false);
      setShowAppointmentTypeSelection(true);
    }
  };

  const handleAppointmentTypeSubmit = () => {
    setLastInteraction(Date.now());
    
    // Track event
    trackEvent("Appointment Type Selected", {
      category: "Lead",
      action: "Appointment Type Selected",
      label: contactInfo.appointmentType
    });
    
    // Show insurance verification after appointment type selection
    setShowAppointmentTypeSelection(false);
    setShowInsuranceVerification(true);
  };

  const handleInsuranceSubmit = () => {
    setLastInteraction(Date.now());
    
    // Track event
    trackEvent("Insurance Information Submitted", {
      category: "Lead",
      action: "Insurance Submitted",
      label: contactInfo.insuranceProvider
    });
    
    // Show symptom assessment after insurance verification
    setShowInsuranceVerification(false);
    setShowSymptomAssessment(true);
  };

  const handleAssessmentAnswer = (value: number) => {
    setLastInteraction(Date.now());
    setAssessmentScore(prev => prev + value);
    
    if (assessmentStep < assessmentQuestions.length) {
      setAssessmentStep(prev => prev + 1);
    } else {
      // Show assessment results
      setShowSymptomAssessment(false);
      setShowAssessmentResults(true);
      
      // Track event
      trackEvent("Assessment Completed", {
        category: "Lead",
        action: "Assessment Completed",
        label: `Score: ${assessmentScore + value}`
      });
      
      // Simulate sending an automated text with FAQs
      setTimeout(() => {
        setAutoResponseSent(true);
      }, 1000);
      
      // Simulate notification to therapist about new inquiry
      setTimeout(() => {
        setNotificationSent(true);
        console.log("Notification sent to therapist about new chat inquiry");
      }, 1500);
    }
  };

  const handleViewResults = () => {
    setLastInteraction(Date.now());
    setShowAssessmentResults(false);
    setShowFAQs(true);
  };

  const handleScheduleNow = () => {
    setLastInteraction(Date.now());
    window.open("https://ahealthieryoucounselingcenter.clientsecure.me", "_blank", "noopener,noreferrer");
    
    trackEvent("Chatbot Schedule Click", {
      category: "Conversion",
      action: "Schedule From Chatbot",
      label: contactInfo.appointmentType || "Not Specified"
    });
    
    // Show thank you message
    setShowFAQs(false);
    setShowScheduleOptions(false);
    setShowThankYou(true);
  };

  const handleShowScheduleOptions = () => {
    setLastInteraction(Date.now());
    setShowFAQs(false);
    setShowScheduleOptions(true);
  };

  const getAssessmentRecommendation = () => {
    // Provide recommendation based on assessment score
    if (assessmentScore >= 10) {
      return "Based on your responses, we recommend scheduling an appointment soon. Your symptoms suggest you could benefit from professional support.";
    } else if (assessmentScore >= 5) {
      return "Your responses indicate you're experiencing some distress. Speaking with a therapist could be helpful in developing coping strategies.";
    } else {
      return "Your responses suggest mild symptoms. While your symptoms appear manageable, therapy can still be beneficial for personal growth and preventative care.";
    }
  };

  // Simulate a real conversation with the therapist
  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    if (notificationSent) {
      // Simulate therapist picking up the conversation after 30 seconds
      timer = setTimeout(() => {
        if (typeof window !== "undefined" && window.document.hasFocus()) {
          // Only show this if the user is still on the page
          setShowFAQs(false);
          setShowScheduleOptions(false);
        }
      }, 30000);
    }
    
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [notificationSent]);

  return (
    <div className="chatbot-container">
      {showBot && (
        <div className="fixed bottom-24 right-4 md:right-8 z-50 shadow-xl rounded-lg overflow-hidden w-[350px] max-w-[90vw]">
          <div className="bg-amber-600 text-white p-3 flex justify-between items-center">
            <div className="font-semibold flex items-center">
              <Shield size={16} className="mr-2" />
              Chat with Kevin's Assistant
            </div>
            <button onClick={toggleBot} className="text-white">
              <X size={20} />
            </button>
          </div>
          
          {!consentGiven ? (
            <div className="bg-white p-4">
              <h3 className="font-semibold text-gray-800 mb-2">Privacy Notice & Consent</h3>
              <div className="text-sm text-gray-600 mb-4 space-y-2">
                <p>
                  This is an automated assistant designed to provide general information about our services and help with scheduling. 
                </p>
                <p>
                  <strong>Important limitations:</strong>
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>This is NOT a therapy session or crisis service</li>
                  <li>Do not share sensitive personal or health information</li>
                  <li>For emergencies, call 988 or 911 immediately</li>
                </ul>
                <p>
                  By continuing, you acknowledge that this conversation is not confidential under HIPAA and should be used only for general inquiries and scheduling assistance.
                </p>
              </div>
              <div className="flex justify-between">
                <Button 
                  onClick={toggleBot} 
                  variant="outline" 
                  className="border-amber-300 text-amber-700 hover:bg-amber-50"
                >
                  Decline
                </Button>
                <Button 
                  onClick={handleConsentGiven} 
                  className="bg-amber-600 hover:bg-amber-700 text-white"
                >
                  I Understand & Agree
                </Button>
              </div>
            </div>
          ) : showContactForm ? (
            <div className="bg-white p-4">
              <h3 className="font-semibold text-gray-800 mb-2">Let's Get Started</h3>
              <p className="text-sm text-gray-600 mb-4">
                Please provide your contact information so we can better assist you. This helps us follow up if needed.
              </p>
              
              <form onSubmit={handleContactFormSubmit} className="space-y-3">
                <div>
                  <label htmlFor="name" className="text-sm font-medium text-gray-700 flex items-center">
                    <User size={14} className="mr-1" /> Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={contactInfo.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                    className="mt-1 border-amber-200"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="text-sm font-medium text-gray-700 flex items-center">
                    <Mail size={14} className="mr-1" /> Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={contactInfo.email}
                    onChange={handleInputChange}
                    placeholder="Your email"
                    className="mt-1 border-amber-200"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="text-sm font-medium text-gray-700 flex items-center">
                    <Phone size={14} className="mr-1" /> Phone
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    value={contactInfo.phone}
                    onChange={handleInputChange}
                    placeholder="Your phone number"
                    className="mt-1 border-amber-200"
                    required
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Preferred contact method
                  </label>
                  <RadioGroup 
                    defaultValue="email" 
                    className="flex space-x-4 mt-1"
                    onValueChange={(value) => handleRadioChange("preferredContact", value)}
                  >
                    <div className="flex items-center space-x-1">
                      <RadioGroupItem value="email" id="email-contact" />
                      <Label htmlFor="email-contact">Email</Label>
                    </div>
                    <div className="flex items-center space-x-1">
                      <RadioGroupItem value="phone" id="phone-contact" />
                      <Label htmlFor="phone-contact">Phone</Label>
                    </div>
                    <div className="flex items-center space-x-1">
                      <RadioGroupItem value="text" id="text-contact" />
                      <Label htmlFor="text-contact">Text</Label>
                    </div>
                  </RadioGroup>
                </div>
                
                <div>
                  <label htmlFor="message" className="text-sm font-medium text-gray-700">
                    How can we help you?
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={contactInfo.message}
                    onChange={handleInputChange}
                    placeholder="Briefly describe what you're looking for"
                    className="mt-1 border-amber-200"
                    rows={3}
                  />
                </div>
                
                <div className="pt-2">
                  <Button 
                    type="submit"
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                  >
                    Continue
                  </Button>
                </div>
                
                <p className="text-xs text-gray-500 text-center mt-2">
                  Your information is kept private and will only be used to assist you better.
                </p>
              </form>
            </div>
          ) : showAppointmentTypeSelection ? (
            <div className="bg-white p-4">
              <h3 className="font-semibold text-gray-800 mb-2">What type of appointment are you interested in?</h3>
              <p className="text-sm text-gray-600 mb-4">
                This helps us understand your needs better.
              </p>
              
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                {appointmentTypes.map((type) => (
                  <div 
                    key={type.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      contactInfo.appointmentType === type.id 
                        ? "bg-amber-50 border-amber-300" 
                        : "bg-white border-gray-200 hover:border-amber-200"
                    }`}
                    onClick={() => handleRadioChange("appointmentType", type.id)}
                  >
                    <div className="flex items-start">
                      <RadioGroupItem 
                        value={type.id} 
                        id={type.id} 
                        className="mt-1 mr-2"
                        checked={contactInfo.appointmentType === type.id}
                        onClick={() => handleRadioChange("appointmentType", type.id)}
                      />
                      <div>
                        <Label htmlFor={type.id} className="font-medium text-gray-800">{type.label}</Label>
                        <p className="text-sm text-gray-600">{type.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="pt-4 mt-3 border-t border-gray-200">
                <Button 
                  onClick={handleAppointmentTypeSubmit}
                  disabled={!contactInfo.appointmentType}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white disabled:opacity-50"
                >
                  Continue
                </Button>
              </div>
            </div>
          ) : showInsuranceVerification ? (
            <div className="bg-white p-4">
              <h3 className="font-semibold text-gray-800 mb-2">Insurance Information</h3>
              <p className="text-sm text-gray-600 mb-4">
                Please select your insurance provider. This helps us verify coverage for your visit.
              </p>
              
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1 mb-4">
                {insuranceProviders.map((provider) => (
                  <div 
                    key={provider}
                    className={`p-2 rounded-lg border cursor-pointer transition-colors ${
                      contactInfo.insuranceProvider === provider 
                        ? "bg-amber-50 border-amber-300" 
                        : "bg-white border-gray-200 hover:border-amber-200"
                    }`}
                    onClick={() => handleRadioChange("insuranceProvider", provider)}
                  >
                    <div className="flex items-center">
                      <RadioGroupItem 
                        value={provider} 
                        id={`insurance-${provider.replace(/\s+/g, '-').toLowerCase()}`}
                        className="mr-2"
                        checked={contactInfo.insuranceProvider === provider}
                        onClick={() => handleRadioChange("insuranceProvider", provider)}
                      />
                      <Label 
                        htmlFor={`insurance-${provider.replace(/\s+/g, '-').toLowerCase()}`}
                        className="text-gray-800"
                      >
                        {provider}
                      </Label>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex items-start space-x-2 mb-4">
                <Checkbox id="verify-later" />
                <div className="grid gap-1.5 leading-none">
                  <label
                    htmlFor="verify-later"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    I'll verify my insurance benefits later
                  </label>
                  <p className="text-xs text-muted-foreground">
                    We can help you understand your coverage during your first appointment.
                  </p>
                </div>
              </div>
              
              <div className="pt-2">
                <Button 
                  onClick={handleInsuranceSubmit}
                  disabled={!contactInfo.insuranceProvider && !document.getElementById("verify-later")?.getAttribute("data-state") === "checked"}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white disabled:opacity-50"
                >
                  Continue
                </Button>
              </div>
            </div>
          ) : showSymptomAssessment ? (
            <div className="bg-white p-4">
              <div className="mb-4">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-semibold text-gray-800">Quick Assessment</h3>
                  <span className="text-xs text-gray-500">Question {assessmentStep} of {assessmentQuestions.length}</span>
                </div>
                <Progress value={(assessmentStep / assessmentQuestions.length) * 100} className="h-1.5" />
              </div>
              
              <div className="mb-6">
                <p className="text-gray-700 mb-4">{assessmentQuestions[assessmentStep - 1].question}</p>
                
                <div className="space-y-2">
                  {assessmentQuestions[assessmentStep - 1].options.map((option) => (
                    <Button
                      key={option.value}
                      variant="outline"
                      className="w-full justify-start border-gray-200 hover:border-amber-300 hover:bg-amber-50 text-left"
                      onClick={() => handleAssessmentAnswer(option.value)}
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
              </div>
              
              <p className="text-xs text-gray-500 text-center">
                Note: This is not a diagnostic tool. It's designed to help us better understand your needs.
              </p>
            </div>
          ) : showAssessmentResults ? (
            <div className="bg-white p-4">
              <h3 className="font-semibold text-gray-800 mb-3">Assessment Results</h3>
              
              <div className="bg-amber-50 p-4 rounded-lg border border-amber-100 mb-4">
                <p className="text-gray-700 mb-3">
                  {getAssessmentRecommendation()}
                </p>
                
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Symptom Severity</span>
                  <span className="text-sm font-medium text-gray-800">
                    {assessmentScore <= 4 ? "Mild" : assessmentScore <= 8 ? "Moderate" : "Significant"}
                  </span>
                </div>
                
                <Progress 
                  value={(assessmentScore / 14) * 100} 
                  className="h-2 mb-4"
                  indicatorClassName={
                    assessmentScore <= 4 
                      ? "bg-green-500" 
                      : assessmentScore <= 8 
                        ? "bg-amber-500" 
                        : "bg-red-500"
                  }
                />
                
                <p className="text-sm text-gray-600">
                  Based on your responses, we recommend scheduling an appointment to discuss your concerns with Kevin.
                </p>
              </div>
              
              <Button 
                onClick={handleViewResults}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white"
              >
                View Next Steps
              </Button>
            </div>
          ) : showFAQs ? (
            <div className="bg-white p-4">
              <div className="mb-4 pb-4 border-b border-gray-200">
                <p className="font-semibold text-amber-700 mb-2">Thank you, {contactInfo.name}!</p>
                <p className="text-gray-700 text-sm">
                  Based on your responses, here are some helpful resources and next steps:
                </p>
              </div>
              
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                {commonFAQs.filter(faq => {
                  // Show relevant FAQs based on appointment type
                  if (contactInfo.appointmentType === "telehealth" && faq.question.toLowerCase().includes("telehealth")) {
                    return true;
                  }
                  if (contactInfo.appointmentType === "transgender" && faq.question.toLowerCase().includes("gender")) {
                    return true;
                  }
                  if (contactInfo.insuranceProvider && faq.question.toLowerCase().includes("insurance")) {
                    return true;
                  }
                  // Always show scheduling and hours FAQs
                  if (faq.question.toLowerCase().includes("schedule") || faq.question.toLowerCase().includes("hours")) {
                    return true;
                  }
                  // Show cancellation policy
                  if (faq.question.toLowerCase().includes("cancellation")) {
                    return true;
                  }
                  return false;
                }).map((faq, index) => (
                  <div key={index} className="bg-amber-50 p-3 rounded-lg border border-amber-100">
                    <p className="font-medium text-gray-800 mb-1">{faq.question}</p>
                    <p className="text-sm text-gray-600">{faq.answer}</p>
                  </div>
                ))}
                
                {/* Personalized recommendation based on assessment */}
                <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                  <p className="font-medium text-gray-800 mb-1">Personalized Recommendation</p>
                  <p className="text-sm text-gray-600">
                    {assessmentScore >= 8 
                      ? "Based on your responses, we recommend scheduling an appointment within the next week. Kevin specializes in helping clients with symptoms like yours."
                      : "Based on your responses, we recommend scheduling an appointment at your earliest convenience. Therapy can be very effective for managing your concerns."}
                  </p>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
                <p className="text-sm text-gray-700">
                  Would you like to schedule an appointment now?
                </p>
                <div className="flex flex-col gap-2">
                  <Button 
                    onClick={handleScheduleNow}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule Now
                  </Button>
                  <Button 
                    onClick={handleShowScheduleOptions}
                    variant="outline"
                    className="w-full border-amber-300 text-amber-700 hover:bg-amber-50"
                  >
                    See More Options
                  </Button>
                </div>
                
                {autoResponseSent && (
                  <p className="text-xs text-gray-500 text-center mt-1">
                    We've sent a summary of this information to your {contactInfo.preferredContact === "email" ? "email" : "phone"}. You can reply directly to continue the conversation.
                  </p>
                )}
              </div>
            </div>
          ) : showScheduleOptions ? (
            <div className="bg-white p-4">
              <h3 className="font-semibold text-gray-800 mb-3">Scheduling Options</h3>
              
              <div className="space-y-4">
                <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
                  <h4 className="font-medium text-gray-800 mb-2">Online Scheduling</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Schedule your appointment instantly through our secure online portal.
                  </p>
                  <Button 
                    onClick={handleScheduleNow}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule Online
                  </Button>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <h4 className="font-medium text-gray-800 mb-2">Phone Scheduling</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Call our office to schedule with a team member.
                  </p>
                  <a 
                    href="tel:+18662272708" 
                    className="flex items-center justify-center w-full py-2 px-4 bg-white border border-gray-300 rounded-md text-gray-700 font-medium hover:bg-gray-50"
                  >
                    <Phone className="mr-2 h-4 w-4" />
                    Call (866) 227-2708
                  </a>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                  <h4 className="font-medium text-gray-800 mb-2">Request a Callback</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    We'll call you back at a time that works for you.
                  </p>
                  <p className="text-xs text-gray-500">
                    Our team will call you at {contactInfo.phone} during our business hours.
                  </p>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-700 mb-3">
                  Looking for a specific service?
                </p>
                <div className="space-y-2">
                  <Button 
                    asChild
                    variant="outline" 
                    className="w-full justify-between border-amber-200 text-amber-700 hover:bg-amber-50"
                  >
                    <Link href="/services/depression-anxiety">
                      Depression & Anxiety Therapy
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button 
                    asChild
                    variant="outline" 
                    className="w-full justify-between border-amber-200 text-amber-700 hover:bg-amber-50"
                  >
                    <Link href="/services/transgender-care">
                      Gender-Affirming Care
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ) : showThankYou ? (
            <div className="bg-white p-4">
              <div className="text-center mb-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600 mb-4">
                  <CheckCircle size={24} />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Thank You!</h3>
                <p className="text-gray-600">
                  We've received your information and will be in touch soon.
                </p>
              </div>
              
              <div className="bg-amber-50 p-4 rounded-lg border border-amber-100 mb-4">
                <h4 className="font-medium text-gray-800 mb-2">What's Next?</h4>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex items-start">
                    <CheckCircle size={16} className="text-amber-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Check your {contactInfo.preferredContact === "email" ? "email" : "phone"} for confirmation details</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle size={16} className="text-amber-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Complete any intake forms sent to you before your appointment</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle size={16} className="text-amber-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Prepare any questions you have for your first session</span>
                  </li>
                </ul>
              </div>
              
              <div className="text-center">
                <Button 
                  asChild
                  variant="outline" 
                  className="border-amber-300 text-amber-700 hover:bg-amber-50"
                >
                  <Link href="/new-clients">
                    New Client Information
                  </Link>
                </Button>
              </div>
            </div>
          ) : showReminderMessage ? (
            <div className="bg-white p-4">
              <div className="flex items-start mb-4">
                <div className="bg-amber-100 p-2 rounded-full mr-3 flex-shrink-0">
                  <Clock size={20} className="text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Still there?</h3>
                  <p className="text-sm text-gray-600">
                    I noticed you haven't completed the process. Would you like to continue where you left off or start over?
                  </p>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Button 
                  variant="outline"
                  className="flex-1 border-amber-300 text-amber-700 hover:bg-amber-50"
                  onClick={() => {
                    setShowReminderMessage(false);
                    setLastInteraction(Date.now());
                  }}
                >
                  Continue
                </Button>
                <Button 
                  className="flex-1 bg-amber-600 hover:bg-amber-700 text-white"
                  onClick={() => {
                    setShowContactForm(true);
                    setShowReminderMessage(false);
                    setShowAppointmentTypeSelection(false);
                    setShowInsuranceVerification(false);
                    setShowSymptomAssessment(false);
                    setAssessmentStep(1);
                    setAssessmentScore(0);
                    setLastInteraction(Date.now());
                  }}
                >
                  Start Over
                </Button>
              </div>
            </div>
          ) : (
            <>
              <Chatbot
                config={config}
                messageParser={MessageParser}
                actionProvider={ActionProvider}
                headerText="Chat with Kevin's Assistant"
                placeholderText="Type your message here..."
              />
              <div className="bg-gray-100 p-3 text-xs text-gray-600">
                <p className="mb-1 font-semibold">HIPAA Privacy Notice:</p>
                <p>This is an automated assistant for general information only. Do not share personal health information. For urgent matters, please call our office at (866) 227-2708.</p>
                {formSubmitted && (
                  <div className="mt-2 pt-2 border-t border-gray-200">
                    <p className="font-semibold text-amber-700">Thank you, {contactInfo.name}!</p>
                    <p>We've received your information and will follow up if needed.</p>
                    {autoResponseSent && (
                      <p className="mt-1">An automated text with FAQs has been sent to your phone. You can reply to that text to continue the conversation with our team.</p>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      <Button
        onClick={toggleBot}
        className="fixed bottom-4 right-4 md:right-8 z-50 bg-amber-600 hover:bg-amber-700 text-white rounded-full h-14 w-14 flex items-center justify-center shadow-lg"
        aria-label="Open chat assistant"
      >
        <div className="relative">
          <MessageCircle size={24} />
          {unreadMessages > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {unreadMessages}
            </span>
          )}
        </div>
      </Button>
    </div>
  );
};

export default ChatbotComponent;
