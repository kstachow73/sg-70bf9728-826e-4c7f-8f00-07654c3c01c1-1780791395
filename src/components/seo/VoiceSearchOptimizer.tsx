
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mic, Search, MapPin } from "lucide-react";

interface VoiceSearchPhrase {
  phrase: string;
  intent: "question" | "command" | "local" | "booking";
  confidence: number;
  relatedKeywords: string[];
  answer: string;
}

interface VoiceSearchOptimizerProps {
  phrases: VoiceSearchPhrase[];
  location?: {
    city: string;
    state: string;
  };
}

export default function VoiceSearchOptimizer({ phrases, location }: VoiceSearchOptimizerProps) {
  const [activePhrase, setActivePhrase] = useState<VoiceSearchPhrase | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState<SpeechRecognition | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && "webkitSpeechRecognition" in window) {
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = "en-US";
      
      recognitionInstance.onresult = (event) => {
        const transcript = event.results[0][0].transcript.toLowerCase();
        handleVoiceQuery(transcript);
      };
      
      recognitionInstance.onend = () => {
        setIsListening(false);
      };
      
      setRecognition(recognitionInstance);
    }
  }, []);

  const handleVoiceQuery = (query: string) => {
    const matchedPhrase = phrases.find(phrase => 
      phrase.phrase.toLowerCase().includes(query) || 
      query.includes(phrase.phrase.toLowerCase()) ||
      phrase.relatedKeywords.some(keyword => query.includes(keyword.toLowerCase()))
    );
    
    if (matchedPhrase) {
      setActivePhrase(matchedPhrase);
    }
  };

  const startListening = () => {
    if (recognition) {
      setIsListening(true);
      recognition.start();
    }
  };

  const getIntentIcon = (intent: string) => {
    switch (intent) {
      case "question": return "❓";
      case "command": return "⚡";
      case "local": return "📍";
      case "booking": return "📅";
      default: return "🔍";
    }
  };

  const getIntentColor = (intent: string) => {
    switch (intent) {
      case "question": return "bg-blue-100 text-blue-800";
      case "command": return "bg-green-100 text-green-800";
      case "local": return "bg-purple-100 text-purple-800";
      case "booking": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const generateVoiceSearchSchema = () => {
    return phrases.map(phrase => ({
      "@type": "Question",
      name: phrase.phrase,
      acceptedAnswer: {
        "@type": "Answer",
        text: phrase.answer
      }
    }));
  };

  return (
    <div className="space-y-6">
      {/* Voice Search Interface */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sage-800">
            <Mic className="h-5 w-5" />
            Voice Search Optimization
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={startListening}
              disabled={!recognition || isListening}
              className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                isListening 
                  ? "bg-red-500 text-white" 
                  : "bg-sage-600 text-white hover:bg-sage-700"
              }`}
            >
              <Mic className="h-4 w-4" />
              {isListening ? "Listening..." : "Test Voice Search"}
            </button>
            
            {location && (
              <div className="flex items-center gap-1 text-sage-600">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{location.city}, {location.state}</span>
              </div>
            )}
          </div>

          {activePhrase && (
            <div className="p-4 bg-sage-50 rounded-md border border-sage-200">
              <h4 className="font-medium text-sage-800 mb-2">Matched Query:</h4>
              <p className="text-sage-700 mb-2">"{activePhrase.phrase}"</p>
              <p className="text-sage-600 text-sm">{activePhrase.answer}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Voice Search Phrases Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {phrases.map((phrase, index) => (
          <Card key={index} className="border-sage-200 hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg text-sage-800 flex items-center gap-2">
                  <span>{getIntentIcon(phrase.intent)}</span>
                  <span className="line-clamp-2">{phrase.phrase}</span>
                </CardTitle>
                <Badge className={getIntentColor(phrase.intent)}>
                  {phrase.intent}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-sage-700 mb-1">Confidence Score:</p>
                  <div className="w-full bg-sage-200 rounded-full h-2">
                    <div 
                      className="bg-sage-600 h-2 rounded-full transition-all"
                      style={{ width: `${phrase.confidence}%` }}
                    />
                  </div>
                  <span className="text-xs text-sage-600">{phrase.confidence}%</span>
                </div>

                <div>
                  <p className="text-sm font-medium text-sage-700 mb-1">Related Keywords:</p>
                  <div className="flex flex-wrap gap-1">
                    {phrase.relatedKeywords.map((keyword, keyIndex) => (
                      <Badge key={keyIndex} variant="secondary" className="text-xs">
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-sage-700 mb-1">Optimized Answer:</p>
                  <p className="text-sm text-sage-600 line-clamp-3">{phrase.answer}</p>
                </div>

                <button
                  onClick={() => setActivePhrase(phrase)}
                  className="w-full px-3 py-2 text-sm bg-sage-100 text-sage-700 rounded-md hover:bg-sage-200 transition-colors"
                >
                  Preview Response
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Schema Markup Preview */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="text-sage-800">Voice Search Schema Markup</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="bg-gray-100 p-4 rounded-md text-xs overflow-x-auto">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: generateVoiceSearchSchema()
            }, null, 2)}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
