// START: speech-interaction-narration-commands
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, Volume2, VolumeX, Play, Pause } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SpeechInteractionProps {
  enabled?: boolean;
  autoNarration?: boolean;
}

export default function SpeechInteraction({ 
  enabled = true, 
  autoNarration = false 
}: SpeechInteractionProps) {
  const [isListening, setIsListening] = useState(false);
  const [isNarrating, setIsNarrating] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [currentText, setCurrentText] = useState("");
  const [transcript, setTranscript] = useState("");

  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setSpeechSupported(
        'SpeechRecognition' in window || 
        'webkitSpeechRecognition' in window ||
        'speechSynthesis' in window
      );

      if ('speechSynthesis' in window) {
        synthRef.current = window.speechSynthesis;
      }

      if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognitionRef.current = new SpeechRecognition();
        
        if (recognitionRef.current) {
          recognitionRef.current.continuous = true;
          recognitionRef.current.interimResults = true;
          recognitionRef.current.lang = 'en-US';

          recognitionRef.current.onresult = (event) => {
            let finalTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; i++) {
              if (event.results[i].isFinal) {
                finalTranscript += event.results[i][0].transcript;
              }
            }
            
            if (finalTranscript) {
              setTranscript(finalTranscript);
              handleVoiceCommand(finalTranscript.toLowerCase().trim());
            }
          };

          recognitionRef.current.onerror = (event) => {
            console.warn('Speech recognition error:', event.error);
            setIsListening(false);
          };

          recognitionRef.current.onend = () => {
            setIsListening(false);
          };
        }
      }
    }
  }, []);

  const handleVoiceCommand = (command: string) => {
    // Track voice command
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'voice_command_used', {
        event_category: 'accessibility',
        event_label: command,
        command_type: 'voice_recognition'
      });
    }

    // Process voice commands
    if (command.includes('schedule') || command.includes('appointment')) {
      speak("I'll help you schedule an appointment. Opening the scheduling page.");
      window.open('https://ahealthieryoucounselingcenter.clientsecure.me', '_blank');
    } else if (command.includes('call') || command.includes('phone')) {
      speak("Calling A Healthier You Counseling Center now.");
      window.location.href = 'tel:+18662272708';
    } else if (command.includes('resources') || command.includes('help')) {
      speak("Here are some mental health resources that might help you.");
      const resourcesSection = document.getElementById('resources');
      if (resourcesSection) {
        resourcesSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (command.includes('about') || command.includes('therapist')) {
      speak("Let me tell you about our therapist and approach.");
      const aboutSection = document.getElementById('about');
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (command.includes('services') || command.includes('therapy')) {
      speak("Here are the therapy services we offer.");
      const servicesSection = document.getElementById('services');
      if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (command.includes('stop') || command.includes('quiet')) {
      stopNarration();
    } else if (command.includes('read') || command.includes('narrate')) {
      narratePage();
    } else {
      speak("I didn't understand that command. You can say things like 'schedule appointment', 'call', 'show resources', or 'read page'.");
    }
  };

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setIsListening(true);
      setTranscript("");
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const speak = (text: string) => {
    if (synthRef.current && text) {
      // Stop any current narration
      synthRef.current.cancel();
      
      utteranceRef.current = new SpeechSynthesisUtterance(text);
      utteranceRef.current.rate = 0.9;
      utteranceRef.current.pitch = 1;
      utteranceRef.current.volume = 0.8;
      
      utteranceRef.current.onstart = () => setIsNarrating(true);
      utteranceRef.current.onend = () => setIsNarrating(false);
      utteranceRef.current.onerror = () => setIsNarrating(false);
      
      synthRef.current.speak(utteranceRef.current);
      setCurrentText(text);
    }
  };

  const stopNarration = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setIsNarrating(false);
      setCurrentText("");
    }
  };

  const narratePage = () => {
    // Get main content text
    const mainContent = document.querySelector('main');
    if (mainContent) {
      const textContent = mainContent.innerText
        .replace(/\s+/g, ' ')
        .trim()
        .substring(0, 500); // Limit to first 500 characters
      
      speak(`Reading page content: ${textContent}`);
    }
  };

  const narrateSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      const textContent = section.innerText
        .replace(/\s+/g, ' ')
        .trim()
        .substring(0, 300);
      
      speak(textContent);
    }
  };

  if (!enabled || !speechSupported) return null;

  return (
    <div className="fixed bottom-20 left-4 z-50 space-y-2">
      {/* Voice Recognition Button */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Button
          onClick={isListening ? stopListening : startListening}
          className={`w-12 h-12 rounded-full shadow-lg ${
            isListening 
              ? 'bg-red-600 hover:bg-red-700 text-white' 
              : 'bg-sage-600 hover:bg-sage-700 text-white'
          }`}
          title={isListening ? "Stop listening" : "Start voice commands"}
        >
          {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
        </Button>
      </motion.div>

      {/* Narration Controls */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Button
          onClick={isNarrating ? stopNarration : narratePage}
          className={`w-12 h-12 rounded-full shadow-lg ${
            isNarrating 
              ? 'bg-orange-600 hover:bg-orange-700 text-white' 
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
          title={isNarrating ? "Stop narration" : "Read page aloud"}
        >
          {isNarrating ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </Button>
      </motion.div>

      {/* Status Indicators */}
      <AnimatePresence>
        {isListening && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-red-100 border border-red-200 rounded-lg p-3 max-w-xs"
          >
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
              <span className="text-sm text-red-800">Listening...</span>
            </div>
            {transcript && (
              <p className="text-xs text-red-600 mt-1">"{transcript}"</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isNarrating && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-blue-100 border border-blue-200 rounded-lg p-3 max-w-xs"
          >
            <div className="flex items-center space-x-2">
              <Volume2 className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-blue-800">Reading aloud...</span>
            </div>
            {currentText && (
              <p className="text-xs text-blue-600 mt-1 line-clamp-2">
                {currentText.substring(0, 50)}...
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Help Text */}
      <div className="bg-sage-50 border border-sage-200 rounded-lg p-2 max-w-xs text-xs text-sage-600">
        <p className="font-medium mb-1">Voice Commands:</p>
        <ul className="space-y-0.5">
          <li>• "Schedule appointment"</li>
          <li>• "Call" or "Phone"</li>
          <li>• "Show resources"</li>
          <li>• "Read page"</li>
          <li>• "Stop"</li>
        </ul>
      </div>
    </div>
  );
}

// Hook for speech functionality
export function useSpeech() {
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    setIsSupported(
      typeof window !== 'undefined' && 
      ('speechSynthesis' in window || 'SpeechRecognition' in window)
    );
  }, []);

  const speak = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  return { isSupported, speak, stopSpeaking };
}
