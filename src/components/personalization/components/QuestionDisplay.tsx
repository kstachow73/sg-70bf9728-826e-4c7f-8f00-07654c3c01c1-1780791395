
import React from "react";
import { motion } from "framer-motion";
import { RadioGroup } from "@/components/ui/radio-group";
import { Question } from "../types";
import QuestionOption from "./QuestionOption";

interface QuestionDisplayProps {
  question: Question;
  onAnswer: (questionId: string, optionId: string, tags: string[]) => void;
}

export default function QuestionDisplay({ 
  question, 
  onAnswer 
}: QuestionDisplayProps) {
  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <h3 className="text-xl font-bold text-gray-900 mb-4">{question.text}</h3>
      
      <RadioGroup className="space-y-3">
        {question.options.map(option => (
          <QuestionOption
            key={option.id}
            questionId={question.id}
            option={option}
            onSelect={() => onAnswer(question.id, option.id, option.tags)}
          />
        ))}
      </RadioGroup>
    </motion.div>
  );
}
