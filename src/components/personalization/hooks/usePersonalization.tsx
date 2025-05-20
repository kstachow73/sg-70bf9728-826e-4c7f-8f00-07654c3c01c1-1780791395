
import { useState } from "react";
import { Resource, Question } from "../types";
import { sortResourcesByRelevance } from "../utils/personalizationUtils";

interface UsePersonalizationProps {
  questions: Question[];
  resources: Resource[];
  maxItems?: number;
}

export default function usePersonalization({
  questions,
  resources,
  maxItems = 3
}: UsePersonalizationProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [personalizedResources, setPersonalizedResources] = useState<Resource[]>([]);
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
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      finishQuestionnaire();
    }
  };

  const finishQuestionnaire = () => {
    // Sort resources by relevance and take top N
    const sortedResources = sortResourcesByRelevance(
      resources,
      selectedTags,
      isMichigan
    );
    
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

  return {
    currentQuestionIndex,
    currentQuestion: questions[currentQuestionIndex],
    answers,
    selectedTags,
    personalizedResources,
    isCompleted,
    isStarted,
    isMichigan,
    handleStart,
    handleAnswer,
    resetQuestionnaire,
    totalQuestions: questions.length
  };
}
