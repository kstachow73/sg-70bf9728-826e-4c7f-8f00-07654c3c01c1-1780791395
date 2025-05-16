
"use client";

import React, { useState } from "react";
import Chatbot from "react-chatbot-kit";
import "react-chatbot-kit/build/main.css";
import config from "./config"; // This import should now resolve to config.tsx
import MessageParser from "./MessageParser";
import ActionProvider from "./ActionProvider";
import { Button } from "@/components/ui/button";
import { MessageCircle, X } from "lucide-react";

const ChatbotComponent = () => {
  const [showBot, setShowBot] = useState(false);

  const toggleBot = () => {
    setShowBot(!showBot);
  };

  return (
    <div className="chatbot-container">
      {showBot && (
        <div className="fixed bottom-24 right-4 md:right-8 z-50 shadow-xl rounded-lg overflow-hidden w-[350px] max-w-[90vw]">
          <div className="bg-amber-600 text-white p-3 flex justify-between items-center">
            <div className="font-semibold">Chat with Kevin's Assistant</div>
            <button onClick={toggleBot} className="text-white">
              <X size={20} />
            </button>
          </div>
          <Chatbot
            config={config}
            messageParser={MessageParser}
            actionProvider={ActionProvider}
            headerText="Chat with Kevin's Assistant"
            placeholderText="Type your message here..."
          />
          <div className="bg-gray-100 p-2 text-xs text-gray-500 text-center">
            This is an automated assistant. For urgent matters, please call our office.
          </div>
        </div>
      )}

      <Button
        onClick={toggleBot}
        className="fixed bottom-4 right-4 md:right-8 z-50 bg-amber-600 hover:bg-amber-700 text-white rounded-full h-14 w-14 flex items-center justify-center shadow-lg"
      >
        <MessageCircle size={24} />
      </Button>
    </div>
  );
};

export default ChatbotComponent;
