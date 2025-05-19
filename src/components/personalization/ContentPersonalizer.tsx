
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Brain, Heart, Users, ArrowRight, BookOpen, FileText, Download } from "lucide-react";

interface ContentPersonalizerProps {
  title?: string;
  description?: string;
  maxItems?: number;
}

interface Resource {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string;
  tags: string[];
}

interface Question {
  id: string;
  text: string;
  options: {
    id: string;
    text: string;
    tags: string[];
  }[];
}

export default function ContentPersonalizer({
  title = "Personalized Resources",
  description = "Answer a few questions to get resources tailored to your needs",
  maxItems = 3
}: ContentPersonalizerProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [personalizedResources, setPersonalizedResources] = useState<Resource[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [isMichigan, setIsMichigan] = useState(false);

  const questions: Question[] = [
    {
      id: "primary_concern",
      text: "What brings you here today?",
      options: [
        { id: "depression", text: "I've been feeling down or depressed", tags: ["depression", "mood"] },
        { id: "anxiety", text: "I'm experiencing anxiety or worry", tags: ["anxiety", "stress"] },
        { id: "identity", text: "I'm exploring my gender identity", tags: ["lgbtq", "transgender"] },
        { id: "relationships", text: "I'm having relationship challenges", tags: ["relationships", "communication"] },
        { id: "general", text: "I'm just looking for general information", tags: ["general", "wellness"] }
      ]
    },
    {
      id: "duration",
      text: "How long have you been experiencing these concerns?",
      options: [
        { id: "recent", text: "Recently (less than a month)", tags: ["acute", "new"] },
        { id: "short", text: "For a few months", tags: ["developing", "short-term"] },
        { id: "long", text: "For a year or longer", tags: ["chronic", "long-term"] },
        { id: "variable", text: "It comes and goes", tags: ["recurring", "cyclical"] }
      ]
    },
    {
      id: "goal",
      text: "What are you hoping to achieve?",
      options: [
        { id: "symptoms", text: "Relief from specific symptoms", tags: ["symptom-focused", "relief"] },
        { id: "understanding", text: "Better understanding of myself", tags: ["insight", "self-awareness"] },
        { id: "skills", text: "Learn new coping skills", tags: ["skills", "coping"] },
        { id: "growth", text: "Personal growth and development", tags: ["growth", "development"] }
      ]
    },
    {
      id: "location",
      text: "Are you located in Michigan?",
      options: [
        { id: "michigan", text: "Yes, I'm in Michigan", tags: ["michigan", "local"] },
        { id: "grand_blanc", text: "Yes, specifically in Grand Blanc area", tags: ["michigan", "grand-blanc", "local"] },
        { id: "no", text: "No, I'm outside Michigan", tags: ["non-local"] }
      ]
    }
  ];

  const allResources: Resource[] = [
    {
      id: "depression-guide",
      title: "Depression Recovery Guide",
      description: "A comprehensive guide to understanding and managing depression with evidence-based strategies.",
      icon: <Brain className="h-8 w-8 text-amber-600" />,
      link: "/resources/depression-recovery",
      tags: ["depression", "mood", "chronic", "symptom-focused"]
    },
    {
      id: "anxiety-toolkit",
      title: "Anxiety Management Toolkit",
      description: "Practical tools and techniques to reduce anxiety and manage stress in daily life.",
      icon: <Download className="h-8 w-8 text-amber-600" />,
      link: "/resources/anxiety-toolkit",
      tags: ["anxiety", "stress", "skills", "coping"]
    },
    {
      id: "michigan-resources",
      title: "Michigan Mental Health Resources",
      description: "Local support options and resources specifically for Michigan residents.",
      icon: <FileText className="h-8 w-8 text-amber-600" />,
      link: "/resources/michigan",
      tags: ["michigan", "local", "general"]
    },
    {
      id: "grand-blanc-support",
      title: "Grand Blanc Community Support",
      description: "Mental health resources and support groups in the Grand Blanc and Genesee County area.",
      icon: <Users className="h-8 w-8 text-amber-600" />,
      link: "/resources/community",
      tags: ["michigan", "grand-blanc", "local", "relationships"]
    },
    {
      id: "transgender-resources",
      title: "Gender-Affirming Care Guide",
      description: "Resources and information for individuals exploring gender identity or seeking transition support.",
      icon: <Heart className="h-8 w-8 text-amber-600" />,
      link: "/services/transgender-care",
      tags: ["lgbtq", "transgender", "self-awareness"]
    },
    {
      id: "self-care",
      title: "Self-Care Strategies",
      description: "Practical approaches to maintaining and improving your mental wellness through self-care.",
      icon: <BookOpen className="h-8 w-8 text-amber-600" />,
      link: "/resources/self-care",
      tags: ["wellness", "general", "growth", "development"]
    },
    {
      id: "seasonal-depression",
      title: "Seasonal Affective Disorder Guide",
      description: "Understanding and managing seasonal mood changes, especially during Michigan winters.",
      icon: <Brain className="h-8 w-8 text-amber-600" />,
      link: "/resources/seasonal-depression",
      tags: ["depression", "michigan", "cyclical", "seasonal"]
    },
    {
      id: "relationship-skills",
      title: "Healthy Relationship Skills",
      description: "Communication techniques and relationship-building strategies for healthier connections.",
      icon: <Users className="h-8 w-8 text-amber-600" />,
      link: "/resources/relationships",
      tags: ["relationships", "communication", "skills"]
    }
  ];

  const handleStart = () => {
    setIsStarted(true);
  };

  const handleAnswer = (questionId: string, optionId: string, tags: string[]) => {
    // Save the answer
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionId
    }));

    // Add tags to selected tags
    setSelectedTags(prev => [...prev, ...tags]);

    // Check if Michigan-related answer was selected
    if (tags.includes("michigan") || tags.includes("grand-blanc")) {
      setIsMichigan(true);
    }

    // Move to next question or finish
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      finishQuestionnaire();
    }
  };

  const finishQuestionnaire = () => {
    // Calculate personalized resources based on tags
    const tagCounts: Record<string, number> = {};
    
    // Count occurrences of each resource tag in selected tags
    allResources.forEach(resource => {
      tagCounts[resource.id] = resource.tags.filter(tag => 
        selectedTags.includes(tag)
      ).length;
    });
    
    // Sort resources by relevance (number of matching tags)
    const sortedResources = [...allResources].sort((a, b) => {
      // Prioritize Michigan resources for Michigan users
      if (isMichigan) {
        const aIsMichigan = a.tags.some(tag => tag === "michigan" || tag === "grand-blanc" || tag === "local");
        const bIsMichigan = b.tags.some(tag => tag === "michigan" || tag === "grand-blanc" || tag === "local");
        
        if (aIsMichigan && !bIsMichigan) return -1;
        if (!aIsMichigan && bIsMichigan) return 1;
      }
      
      return (tagCounts[b.id] || 0) - (tagCounts[a.id] || 0);
    });
    
    // Take top N resources
    setPersonalizedResources(sortedResources.slice(0, maxItems));
    setIsCompleted(true);
  };

  const resetQuestionnaire = () => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setSelectedTags([]);
    setPersonalizedResources([]);
    setIsCompleted(false);
    setIsStarted(false);
    setIsMichigan(false);
  };

  const currentQuestion = questions[currentQuestionIndex];

  // Generate personalized call-to-action message
  const generateCTA = () => {
    if (answers.primary_concern === "depression") {
      return "Take the first step toward feeling better";
    } else if (answers.primary_concern === "anxiety") {
      return "Start your journey to a calmer mind";
    } else if (answers.primary_concern === "identity") {
      return "Begin your authentic journey with support";
    } else if (answers.primary_concern === "relationships") {
      return "Build healthier connections with expert guidance";
    } else {
      return "Schedule a consultation to learn more";
    }
  };

  return (
    <div className="w-full">
      {!isStarted ? (
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">{description}</p>
          <Button 
            onClick={handleStart}
            className="bg-amber-600 hover:bg-amber-700 text-white"
          >
            Start Quick Assessment
          </Button>
        </div>
      ) : !isCompleted ? (
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-amber-600 transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
            <p className="text-right text-sm text-gray-500 mt-1">
              Question {currentQuestionIndex + 1} of {questions.length}
            </p>
          </div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">{currentQuestion.text}</h3>
              
              <RadioGroup className="space-y-3">
                {currentQuestion.options.map(option => (
                  <div 
                    key={option.id}
                    className="flex items-center space-x-2 p-3 rounded-lg border border-gray-200 hover:border-amber-300 hover:bg-amber-50 cursor-pointer transition-colors"
                    onClick={() => handleAnswer(currentQuestion.id, option.id, option.tags)}
                  >
                    <RadioGroupItem 
                      value={option.id} 
                      id={`${currentQuestion.id}-${option.id}`} 
                      className="text-amber-600"
                    />
                    <Label 
                      htmlFor={`${currentQuestion.id}-${option.id}`}
                      className="flex-grow cursor-pointer"
                    >
                      {option.text}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        <div>
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Your Personalized Resources</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Based on your responses, we've selected these resources that may be helpful for you.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {personalizedResources.map((resource, index) => (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="h-full border-amber-200 hover:shadow-md transition-shadow duration-300">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="bg-amber-50 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      {resource.icon}
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">{resource.title}</h4>
                    <p className="text-gray-600 mb-auto">{resource.description}</p>
                    <div className="mt-4 pt-4 border-t border-amber-100">
                      <Button 
                        asChild 
                        variant="outline" 
                        className="w-full border-amber-400 text-amber-700 hover:bg-amber-50"
                      >
                        <Link href={resource.link}>
                          View Resource
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <div className="bg-amber-50 p-6 rounded-lg border border-amber-200 text-center">
            <h4 className="text-xl font-bold text-gray-900 mb-2">Ready for personalized support?</h4>
            <p className="text-gray-600 mb-4">
              {generateCTA()}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button 
                asChild
                className="bg-amber-600 hover:bg-amber-700 text-white"
              >
                <Link href="https://ahealthieryoucounselingcenter.clientsecure.me">
                  Schedule Consultation
                </Link>
              </Button>
              <Button 
                variant="outline" 
                className="border-amber-400 text-amber-700 hover:bg-amber-50"
                onClick={resetQuestionnaire}
              >
                Retake Assessment
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
