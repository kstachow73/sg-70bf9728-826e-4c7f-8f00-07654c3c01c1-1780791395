
import React from "react";
import { RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

interface QuestionOptionProps {
  questionId: string;
  option: {
    id: string;
    text: string;
    tags: string[];
  };
  onSelect: () => void;
}

export default function QuestionOption({ 
  questionId, 
  option, 
  onSelect 
}: QuestionOptionProps) {
  return (
    <div 
      className="flex items-center space-x-2 p-3 rounded-lg border border-gray-200 hover:border-sage-300 hover:bg-sage-50 cursor-pointer transition-colors"
      onClick={onSelect}
    >
      <RadioGroupItem 
        value={option.id} 
        id={`${questionId}-${option.id}`} 
        className="text-sage-600"
      />
      <Label 
        htmlFor={`${questionId}-${option.id}`}
        className="flex-grow cursor-pointer"
      >
        {option.text}
      </Label>
    </div>
  );
}
