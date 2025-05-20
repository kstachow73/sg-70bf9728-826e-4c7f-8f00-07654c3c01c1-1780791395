
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { AnimatePresence } from "framer-motion";
import { ContentPersonalizerProps, Resource } from "./types";
import { personalizedQuestions } from "./data/questionsData";
import { personalizedResources } from "./data/resourcesData";
import { generatePersonalizedCTA, sortResourcesByRelevance } from "./utils/personalizationUtils";
import QuestionnaireProgress from "./components/QuestionnaireProgress";
import QuestionDisplay from "./components/QuestionDisplay";
import ResourcesGrid from "./components/ResourcesGrid";
import CallToAction from "./components/CallToAction";

export default function ContentPersonalizer({
  title = "Personalized Resources",
  description = "Answer a few questions to get resources tailored to your needs",
  maxItems = 3
}: ContentPersonalizerProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [personalizedResourcesList, setPersonalizedResourcesList] = useState<Resource[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [isMichigan, setIsMichigan] = useState(false);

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
    if (currentQuestionIndex < personalizedQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      finishQuestionnaire();
    }
  };

  const finishQuestionnaire = () => {
    // Sort resources by relevance and take top N
    const sortedResources = sortResourcesByRelevance(
      personalizedResources,
      selectedTags,
      isMichigan
    );
    
    setPersonalizedResourcesList(sortedResources.slice(0, maxItems));
    setIsCompleted(true);
  };

  const resetQuestionnaire = () => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setSelectedTags([]);
    setPersonalizedResourcesList([]);
    setIsCompleted(false);
    setIsStarted(false);
    setIsMichigan(false);
  };

  const currentQuestion = personalizedQuestions[currentQuestionIndex];
  const ctaMessage = generatePersonalizedCTA(answers.primary_concern);

  if (!isStarted) {
    return (
      <div className="w-full text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">{description}</p>
        <Button 
          onClick={handleStart}
          className="bg-sage-600 hover:bg-sage-700 text-white"
        >
          Start Quick Assessment
        </Button>
      </div>
    );
  }

  if (!isCompleted) {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <QuestionnaireProgress 
          currentIndex={currentQuestionIndex} 
          totalQuestions={personalizedQuestions.length} 
        />
        
        <AnimatePresence mode="wait">
          <QuestionDisplay 
            question={currentQuestion} 
            onAnswer={handleAnswer} 
          />
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Your Personalized Resources</h3>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Based on your responses, we've selected these resources that may be helpful for you.
        </p>
      </div>
      
      <ResourcesGrid resources={personalizedResourcesList} />
      <CallToAction message={ctaMessage} onReset={resetQuestionnaire} />
    </div>
  );
}
