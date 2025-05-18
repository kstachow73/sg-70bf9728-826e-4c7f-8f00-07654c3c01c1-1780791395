
"use client";

import React, { useState } from "react";
import Chatbot from "react-chatbot-kit";
import "react-chatbot-kit/build/main.css";
import config from "./config";
import MessageParser from "./MessageParser";
import ActionProvider from "./ActionProvider";
import { Button } from "@/components/ui/button";
import { MessageCircle, X, Shield, User, Mail, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trackEvent } from "@/lib/analytics";

const ChatbotComponent = () => {
  const [showBot, setShowBot] = useState(false);
  const [consentGiven, setConsentGiven] = useState(false);
  const [showContactForm, setShowContactForm] = useState(true);
  const [contactInfo, setContactInfo] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [autoResponseSent, setAutoResponseSent] = useState(false);

  const toggleBot = () => {
    setShowBot(!showBot);
    
    if (!showBot) {
      // Track chatbot open event
      trackEvent("Chatbot Opened", {
        category: "Engagement",
        action: "Chatbot Open"
      });
    }
  };

  const handleConsentGiven = () => {
    setConsentGiven(true);
    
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
  };

  const handleContactFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Store contact info in localStorage for demo purposes
    // In a real implementation, this would be sent to a CRM system
    if (typeof window !== "undefined") {
      localStorage.setItem("chatbot_contact", JSON.stringify(contactInfo));
      
      // Track event
      trackEvent("Chatbot Contact Form Submitted", {
        category: "Engagement",
        action: "Chatbot Form Submit"
      });
      
      // Simulate sending an automated text with FAQs (as mentioned in the video)
      setTimeout(() => {
        setAutoResponseSent(true);
        console.log("Automated FAQ text sent to client's phone:", contactInfo.phone);
      }, 1000);
      
      // Simulate notification to therapist about new inquiry
      setTimeout(() => {
        console.log("Notification sent to therapist about new chat inquiry");
      }, 1500);
    }
    
    setFormSubmitted(true);
    setShowContactForm(false);
  };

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
                    Start Chat
                  </Button>
                </div>
                
                <p className="text-xs text-gray-500 text-center mt-2">
                  Your information is kept private and will only be used to assist you better.
                </p>
              </form>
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
        <MessageCircle size={24} />
      </Button>
    </div>
  );
};

export default ChatbotComponent;
