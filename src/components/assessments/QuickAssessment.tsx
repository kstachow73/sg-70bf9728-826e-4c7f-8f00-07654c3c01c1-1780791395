
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { AlertCircle, ArrowRight, RefreshCw } from "lucide-react";
import Link from "next/link";

export default function QuickAssessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const questions = [
    "Over the past 2 weeks, how often have you felt little interest or pleasure in doing things?",
    "Over the past 2 weeks, how often have you felt down, depressed, or hopeless?",
    "Over the past 2 weeks, how often have you felt nervous, anxious, or on edge?",
    "Over the past 2 weeks, how often have you been unable to stop or control worrying?",
  ];

  const options = [
    { value: "0", label: "Not at all" },
    { value: "1", label: "Several days" },
    { value: "2", label: "More than half the days" },
    { value: "3", label: "Nearly every day" },
  ];

  const handleNext = () => {
    if (selectedOption !== null) {
      const newAnswers = [...answers, parseInt(selectedOption)];
      setAnswers(newAnswers);
      setSelectedOption(null);
      
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setShowResults(true);
      }
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResults(false);
    setSelectedOption(null);
  };

  const getScore = () => {
    return answers.reduce((sum, score) => sum + score, 0);
  };

  const getResultMessage = () => {
    const score = getScore();
    const maxPossibleScore = questions.length * 3;
    const percentage = (score / maxPossibleScore) * 100;

    if (percentage < 25) {
      return {
        title: "Minimal Symptoms",
        message: "Your responses suggest minimal symptoms of depression or anxiety. Continue practicing self-care and monitoring your mental health.",
        color: "green"
      };
    } else if (percentage < 50) {
      return {
        title: "Mild Symptoms",
        message: "Your responses suggest mild symptoms of depression or anxiety. Consider exploring self-help resources or speaking with a professional if these symptoms persist.",
        color: "yellow"
      };
    } else if (percentage < 75) {
      return {
        title: "Moderate Symptoms",
        message: "Your responses suggest moderate symptoms of depression or anxiety. Consider speaking with a mental health professional for a comprehensive assessment.",
        color: "orange"
      };
    } else {
      return {
        title: "Severe Symptoms",
        message: "Your responses suggest significant symptoms of depression or anxiety. We recommend speaking with a mental health professional as soon as possible.",
        color: "red"
      };
    }
  };

  return (
    <Card className="border-amber-200 overflow-hidden">
      <CardContent className="p-6">
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Quick Mental Health Check-In</h3>
          <p className="text-gray-600 text-sm">
            This brief assessment can help you gauge your current mental health. It's not a diagnostic tool, but can indicate if you might benefit from professional support.
          </p>
        </div>

        {showResults ? (
          <div className="space-y-6">
            <div className={`p-4 rounded-lg ${
              getResultMessage().color === "green" ? "bg-green-50 border border-green-200" :
              getResultMessage().color === "yellow" ? "bg-amber-50 border border-amber-200" :
              getResultMessage().color === "orange" ? "bg-orange-50 border border-orange-200" :
              "bg-red-50 border border-red-200"
            }`}>
              <h4 className={`font-semibold mb-2 ${
                getResultMessage().color === "green" ? "text-green-800" :
                getResultMessage().color === "yellow" ? "text-amber-800" :
                getResultMessage().color === "orange" ? "text-orange-800" :
                "text-red-800"
              }`}>
                {getResultMessage().title}
              </h4>
              <p className={`${
                getResultMessage().color === "green" ? "text-green-700" :
                getResultMessage().color === "yellow" ? "text-amber-700" :
                getResultMessage().color === "orange" ? "text-orange-700" :
                "text-red-700"
              }`}>
                {getResultMessage().message}
              </p>
            </div>

            <div className="flex flex-col space-y-3">
              <Button 
                onClick={resetQuiz}
                variant="outline" 
                className="border-amber-300 text-amber-700 hover:bg-amber-50 flex items-center justify-center"
              >
                <RefreshCw className="mr-2 h-4 w-4" /> Take Assessment Again
              </Button>
              
              <Button asChild className="bg-amber-600 hover:bg-amber-700">
                <Link href="/mental-health-assessments" className="flex items-center justify-center">
                  Take Full Assessments <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              
              <div className="pt-4 border-t border-gray-200 mt-2">
                <div className="flex items-start">
                  <AlertCircle className="h-5 w-5 text-amber-600 mr-2 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-600">
                    This is not a diagnostic tool. For a proper evaluation, please consult with a mental health professional.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-500">Question {currentQuestion + 1} of {questions.length}</span>
              <span className="text-sm font-medium text-gray-500">{Math.round(((currentQuestion) / questions.length) * 100)}% Complete</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div 
                className="bg-amber-600 h-1.5 rounded-full" 
                style={{ width: `${((currentQuestion) / questions.length) * 100}%` }}
              ></div>
            </div>
            
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">{questions[currentQuestion]}</h4>
              
              <RadioGroup value={selectedOption || ""} onValueChange={setSelectedOption} className="space-y-3">
                {options.map((option) => (
                  <div key={option.value} className="flex items-center space-x-2 border border-gray-200 rounded-md p-3 hover:bg-gray-50 transition-colors">
                    <RadioGroupItem value={option.value} id={`option-${option.value}`} />
                    <Label htmlFor={`option-${option.value}`} className="flex-1 cursor-pointer">{option.label}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
            
            <Button 
              onClick={handleNext} 
              disabled={selectedOption === null}
              className="w-full bg-amber-600 hover:bg-amber-700"
            >
              {currentQuestion < questions.length - 1 ? "Next Question" : "See Results"}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
