
"use client";

import React, { useState } from "react";
import Chatbot from "react-chatbot-kit";
import "react-chatbot-kit/build/main.css";
import config from "./config";
import MessageParser from "./MessageParser";
import ActionProvider from "./ActionProvider";
import { Button } from "@/components/ui/button";
import { MessageCircle, X, Shield } from "lucide-react";

const ChatbotComponent = () => {
  const [showBot, setShowBot] = useState(false);
  const [consentGiven, setConsentGiven] = useState(false);

  const toggleBot = () => {
    setShowBot(!showBot);
  };

  const handleConsentGiven = () => {
    setConsentGiven(true);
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
