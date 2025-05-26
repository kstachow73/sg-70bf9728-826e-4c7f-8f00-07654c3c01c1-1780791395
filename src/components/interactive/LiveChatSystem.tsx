
"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Send, User, Bot, Phone, Calendar, AlertCircle } from "lucide-react";

interface ChatMessage {
  id: string;
  type: "user" | "bot" | "agent";
  content: string;
  timestamp: string;
  metadata?: {
    intent?: string;
    confidence?: number;
    escalated?: boolean;
  };
}

interface AgentInfo {
  id: string;
  name: string;
  status: "online" | "busy" | "offline";
  specialties: string[];
  responseTime: string;
}

interface LiveChatSystemProps {
  onEscalateToHuman: (chatHistory: ChatMessage[]) => void;
  onScheduleAppointment: () => void;
  onEmergencyDetected: (message: string) => void;
}

export default function LiveChatSystem({ onEscalateToHuman, onScheduleAppointment, onEmergencyDetected }: LiveChatSystemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [chatMode, setChatMode] = useState<"ai" | "human">("ai");
  const [waitingForAgent, setWaitingForAgent] = useState(false);
  const [currentAgent, setCurrentAgent] = useState<AgentInfo | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const availableAgents: AgentInfo[] = [
    {
      id: "agent1",
      name: "Sarah Johnson, LCSW",
      status: "online",
      specialties: ["Anxiety", "Depression", "Trauma"],
      responseTime: "Usually responds in 2-3 minutes"
    },
    {
      id: "agent2", 
      name: "Dr. Michael Chen",
      status: "busy",
      specialties: ["LGBTQ+ Issues", "Relationship Counseling"],
      responseTime: "Usually responds in 5-10 minutes"
    }
  ];

  const emergencyKeywords = [
    "suicide", "kill myself", "end it all", "hurt myself", "self harm",
    "overdose", "emergency", "crisis", "can't go on", "want to die"
  ];

  const intentPatterns = {
    appointment: ["schedule", "appointment", "book", "availability", "when can I"],
    crisis: ["emergency", "crisis", "urgent", "help me", "desperate"],
    information: ["what is", "how does", "tell me about", "explain"],
    pricing: ["cost", "price", "insurance", "fee", "payment"],
    services: ["therapy", "counseling", "treatment", "help with"]
  };

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      addBotMessage("Hello! I'm here to help you with any questions about our therapy services. How can I assist you today?");
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const detectIntent = (message: string): { intent: string; confidence: number } => {
    const lowerMessage = message.toLowerCase();
    
    for (const [intent, patterns] of Object.entries(intentPatterns)) {
      for (const pattern of patterns) {
        if (lowerMessage.includes(pattern)) {
          return { intent, confidence: 0.8 };
        }
      }
    }
    
    return { intent: "general", confidence: 0.5 };
  };

  const checkForEmergency = (message: string): boolean => {
    const lowerMessage = message.toLowerCase();
    return emergencyKeywords.some(keyword => lowerMessage.includes(keyword));
  };

  const generateBotResponse = (userMessage: string, intent: string): string => {
    const responses = {
      appointment: "I'd be happy to help you schedule an appointment! Let me connect you with our scheduling system. You can also call us directly at (866) 227-2708.",
      crisis: "I understand you're going through a difficult time. If this is an emergency, please call 911 or the National Suicide Prevention Lifeline at 988. Would you like me to connect you with one of our therapists right away?",
      information: "I can provide information about our therapy services. We offer individual therapy for depression, anxiety, LGBTQ+ issues, and more. What specific area would you like to know about?",
      pricing: "Our therapy sessions are covered by most major insurance plans. We also offer sliding scale fees for those without insurance. Would you like me to help you verify your insurance coverage?",
      services: "We provide comprehensive mental health services including individual therapy, telehealth sessions, and specialized care for various concerns. What type of support are you looking for?",
      general: "Thank you for your message. I'm here to help with any questions about our therapy services. You can also speak with one of our licensed therapists if you'd prefer human assistance."
    };

    return responses[intent as keyof typeof responses] || responses.general;
  };

  const addMessage = (type: "user" | "bot" | "agent", content: string, metadata?: any) => {
    const newMessage: ChatMessage = {
      id: `msg_${Date.now()}`,
      type,
      content,
      timestamp: new Date().toISOString(),
      metadata
    };

    setMessages(prev => [...prev, newMessage]);
    return newMessage;
  };

  const addBotMessage = (content: string, metadata?: any) => {
    setIsTyping(true);
    setTimeout(() => {
      addMessage("bot", content, metadata);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage = addMessage("user", inputValue);
    const messageContent = inputValue;
    setInputValue("");

    // Check for emergency keywords
    if (checkForEmergency(messageContent)) {
      onEmergencyDetected(messageContent);
      addBotMessage(
        "I notice you may be in crisis. Please reach out for immediate help: Call 911 for emergencies or 988 for the Suicide & Crisis Lifeline. I'm also connecting you with our crisis support team.",
        { escalated: true }
      );
      setTimeout(() => escalateToHuman(), 2000);
      return;
    }

    if (chatMode === "ai") {
      const { intent, confidence } = detectIntent(messageContent);
      
      if (intent === "appointment") {
        addBotMessage("I can help you schedule an appointment. Let me get our booking system ready for you.");
        setTimeout(() => {
          onScheduleAppointment();
        }, 1500);
      } else {
        const response = generateBotResponse(messageContent, intent);
        addBotMessage(response, { intent, confidence });
        
        // Suggest human handoff for complex queries
        if (confidence < 0.7) {
          setTimeout(() => {
            addBotMessage("Would you like to speak with one of our licensed therapists for more personalized assistance?");
          }, 2000);
        }
      }
    } else {
      // Human agent mode - simulate agent response
      setTimeout(() => {
        addMessage("agent", "Thank you for your message. I'm reviewing your question and will respond shortly.");
      }, 1000 + Math.random() * 2000);
    }
  };

  const escalateToHuman = () => {
    setWaitingForAgent(true);
    setChatMode("human");
    
    // Simulate finding available agent
    setTimeout(() => {
      const availableAgent = availableAgents.find(agent => agent.status === "online");
      if (availableAgent) {
        setCurrentAgent(availableAgent);
        setWaitingForAgent(false);
        addMessage("agent", `Hi, I'm ${availableAgent.name}. I've reviewed your conversation and I'm here to help. How can I best support you today?`);
      } else {
        addBotMessage("All our therapists are currently with other clients. You're #2 in queue. Estimated wait time: 5-8 minutes. Would you like to leave a message or schedule a callback?");
      }
      
      onEscalateToHuman(messages);
    }, 3000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getMessageIcon = (type: string) => {
    switch (type) {
      case "user": return <User className="h-4 w-4" />;
      case "agent": return <User className="h-4 w-4 text-green-600" />;
      default: return <Bot className="h-4 w-4 text-blue-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "bg-green-100 text-green-800";
      case "busy": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="bg-sage-600 hover:bg-sage-700 rounded-full w-14 h-14 shadow-lg"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 h-[500px] flex flex-col">
      <Card className="border-sage-200 shadow-xl h-full flex flex-col">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg text-sage-800 flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              Live Support
            </CardTitle>
            <Button
              onClick={() => setIsOpen(false)}
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
            >
              ×
            </Button>
          </div>
          
          {chatMode === "human" && currentAgent && (
            <div className="flex items-center gap-2 text-sm">
              <Badge className={getStatusColor(currentAgent.status)}>
                {currentAgent.status}
              </Badge>
              <span className="text-sage-600">{currentAgent.name}</span>
            </div>
          )}
          
          {waitingForAgent && (
            <div className="flex items-center gap-2 text-sm text-yellow-600">
              <AlertCircle className="h-4 w-4" />
              <span>Connecting you with a therapist...</span>
            </div>
          )}
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col p-0">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 ${message.type === "user" ? "justify-end" : "justify-start"}`}
              >
                {message.type !== "user" && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-sage-100 flex items-center justify-center">
                    {getMessageIcon(message.type)}
                  </div>
                )}
                
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.type === "user"
                      ? "bg-sage-600 text-white"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </p>
                </div>
                
                {message.type === "user" && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-sage-600 flex items-center justify-center">
                    <User className="h-4 w-4 text-white" />
                  </div>
                )}
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-2 justify-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-sage-100 flex items-center justify-center">
                  <Bot className="h-4 w-4 text-blue-600" />
                </div>
                <div className="bg-gray-100 p-3 rounded-lg">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
          
          <div className="p-4 border-t border-sage-200">
            {chatMode === "ai" && (
              <div className="flex gap-2 mb-3">
                <Button
                  onClick={escalateToHuman}
                  size="sm"
                  variant="outline"
                  className="text-xs"
                >
                  <User className="h-3 w-3 mr-1" />
                  Talk to Therapist
                </Button>
                <Button
                  onClick={onScheduleAppointment}
                  size="sm"
                  variant="outline"
                  className="text-xs"
                >
                  <Calendar className="h-3 w-3 mr-1" />
                  Schedule
                </Button>
                <Button
                  onClick={() => window.open("tel:+18662272708")}
                  size="sm"
                  variant="outline"
                  className="text-xs"
                >
                  <Phone className="h-3 w-3 mr-1" />
                  Call
                </Button>
              </div>
            )}
            
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1"
                disabled={waitingForAgent}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || waitingForAgent}
                className="bg-sage-600 hover:bg-sage-700"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
