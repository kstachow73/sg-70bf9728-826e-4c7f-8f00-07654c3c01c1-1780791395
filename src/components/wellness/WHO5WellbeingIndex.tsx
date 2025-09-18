
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle2, Info, Heart, AlertTriangle } from 'lucide-react';

interface WHO5Response {
  question: number;
  value: number;
}

const WHO5_QUESTIONS = [
  {
    id: 1,
    text: "I have felt cheerful and in good spirits"
  },
  {
    id: 2,
    text: "I have felt calm and relaxed"
  },
  {
    id: 3,
    text: "I have felt active and vigorous"
  },
  {
    id: 4,
    text: "I woke up feeling fresh and rested"
  },
  {
    id: 5,
    text: "My daily life has been filled with things that interest me"
  }
];

const RESPONSE_OPTIONS = [
  { value: 5, label: "All of the time" },
  { value: 4, label: "Most of the time" },
  { value: 3, label: "More than half of the time" },
  { value: 2, label: "Less than half of the time" },
  { value: 1, label: "Some of the time" },
  { value: 0, label: "At no time" }
];

export function WHO5WellbeingIndex() {
  const [responses, setResponses] = useState<WHO5Response[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const handleResponse = (questionId: number, value: number) => {
    const newResponses = responses.filter(r => r.question !== questionId);
    newResponses.push({ question: questionId, value });
    setResponses(newResponses);
  };

  const canProceed = () => {
    return responses.some(r => r.question === currentQuestion + 1);
  };

  const nextQuestion = () => {
    if (currentQuestion < WHO5_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setIsComplete(true);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateRawScore = () => {
    return responses.reduce((sum, response) => sum + response.value, 0);
  };

  const calculatePercentageScore = () => {
    const rawScore = calculateRawScore();
    return (rawScore / 25) * 100; // Convert to percentage (0-100)
  };

  const getWellbeingLevel = (percentageScore: number) => {
    if (percentageScore < 50) {
      return { 
        level: 'Poor', 
        color: 'text-red-600', 
        bgColor: 'bg-red-50 border-red-200',
        description: 'Poor well-being - may indicate depression',
        recommendation: 'Consider seeking professional support or counseling'
      };
    } else if (percentageScore < 70) {
      return { 
        level: 'Below Average', 
        color: 'text-orange-600', 
        bgColor: 'bg-orange-50 border-orange-200',
        description: 'Below average well-being',
        recommendation: 'Focus on self-care and stress management strategies'
      };
    } else if (percentageScore < 85) {
      return { 
        level: 'Good', 
        color: 'text-blue-600', 
        bgColor: 'bg-blue-50 border-blue-200',
        description: 'Good well-being',
        recommendation: 'Maintain current positive practices and continue monitoring'
      };
    } else {
      return { 
        level: 'Excellent', 
        color: 'text-green-600', 
        bgColor: 'bg-green-50 border-green-200',
        description: 'Excellent well-being',
        recommendation: 'Continue your positive lifestyle and consider sharing strategies with others'
      };
    }
  };

  const getWellbeingStrategies = (percentageScore: number) => {
    const baseStrategies = [
      "Practice regular physical exercise",
      "Maintain a consistent sleep schedule",
      "Engage in activities you enjoy",
      "Connect with supportive friends and family"
    ];

    if (percentageScore < 50) {
      return [
        "Consider speaking with a mental health professional",
        "Focus on basic self-care needs (sleep, nutrition, hygiene)",
        "Start with small, achievable daily goals",
        "Reach out to trusted friends or family for support",
        ...baseStrategies
      ];
    } else if (percentageScore < 70) {
      return [
        "Identify and address sources of stress",
        "Practice relaxation techniques like deep breathing",
        "Consider mindfulness or meditation practices",
        ...baseStrategies,
        "Maintain a gratitude journal"
      ];
    } else if (percentageScore < 85) {
      return [
        "Continue current positive practices",
        "Set new personal growth goals",
        ...baseStrategies,
        "Consider helping others to boost your own well-being",
        "Try new activities or hobbies"
      ];
    } else {
      return [
        "Maintain your excellent practices",
        "Consider mentoring others in well-being strategies",
        "Explore new challenges for continued growth",
        ...baseStrategies,
        "Share your positive strategies with your community"
      ];
    }
  };

  const progress = ((currentQuestion + 1) / WHO5_QUESTIONS.length) * 100;
  const currentQuestionData = WHO5_QUESTIONS[currentQuestion];

  if (isComplete) {
    const rawScore = calculateRawScore();
    const percentageScore = calculatePercentageScore();
    const wellbeing = getWellbeingLevel(percentageScore);
    const strategies = getWellbeingStrategies(percentageScore);
    const isPoorWellbeing = percentageScore < 50;

    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl font-bold">WHO-5 Well-being Index Results</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {isPoorWellbeing && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start">
                <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-red-800">Consider Professional Support</h3>
                  <p className="text-red-700 mt-1">
                    Your well-being score suggests you may be experiencing significant distress. 
                    Consider speaking with a mental health professional or your healthcare provider.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="text-center">
            <div className="flex justify-center space-x-8">
              <div>
                <div className="text-2xl font-bold text-gray-600">{rawScore}/25</div>
                <div className="text-sm text-gray-500">Raw Score</div>
              </div>
              <div>
                <div className="text-4xl font-bold">{Math.round(percentageScore)}%</div>
                <div className="text-sm text-gray-500">Well-being Score</div>
              </div>
            </div>
            <div className={`text-xl font-semibold mt-4 ${wellbeing.color}`}>
              {wellbeing.level} Well-being
            </div>
            <p className="text-gray-600 mt-2">{wellbeing.description}</p>
          </div>

          <div className={`border rounded-lg p-4 ${wellbeing.bgColor}`}>
            <div className="flex items-start">
              <Heart className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-800">Recommendation</h3>
                <p className="text-gray-700 mt-2">{wellbeing.recommendation}</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start">
              <Info className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-blue-800">Understanding Your Score</h3>
                <div className="text-blue-700 mt-2 space-y-2 text-sm">
                  <p><strong>WHO-5 Score Ranges:</strong></p>
                  <p>• 0-49%: Poor well-being (may indicate depression)</p>
                  <p>• 50-69%: Below average well-being</p>
                  <p>• 70-84%: Good well-being</p>
                  <p>• 85-100%: Excellent well-being</p>
                  <br />
                  <p><strong>About the WHO-5:</strong> The WHO-5 is one of the most widely used questionnaires 
                  assessing subjective psychological well-being. It covers positive mood, vitality, and general interests.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold mb-3">Strategies to Improve Well-being:</h3>
            <ul className="space-y-2 text-sm">
              {strategies.map((strategy, index) => (
                <li key={index} className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  {strategy}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="font-semibold text-green-800 mb-2">Remember:</h3>
            <p className="text-green-700 text-sm">
              Well-being can fluctuate based on life circumstances. Regular self-assessment and 
              proactive self-care can help maintain and improve your mental health over time.
            </p>
          </div>

          <Button 
            onClick={() => {
              setResponses([]);
              setCurrentQuestion(0);
              setIsComplete(false);
            }}
            className="w-full"
          >
            Take Assessment Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="text-xl">WHO-5 Well-being Index</CardTitle>
            <p className="text-sm text-gray-600 mt-1">
              Question {currentQuestion + 1} of {WHO5_QUESTIONS.length}
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600">{Math.round(progress)}%</div>
            <div className="text-sm text-gray-500">Complete</div>
          </div>
        </div>
        <Progress value={progress} className="mt-4" />
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-lg mb-4">Over the last two weeks:</h3>
          <p className="text-lg mb-4">{currentQuestionData.text}</p>
          <p className="text-sm text-gray-600 mb-4">
            Please select the response that best describes your experience:
          </p>
          
          <RadioGroup
            value={responses.find(r => r.question === currentQuestion + 1)?.value.toString() || ""}
            onValueChange={(value) => handleResponse(currentQuestion + 1, parseInt(value))}
          >
            {RESPONSE_OPTIONS.map((option) => (
              <div key={option.value} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white transition-colors">
                <RadioGroupItem value={option.value.toString()} id={`option-${option.value}`} />
                <Label 
                  htmlFor={`option-${option.value}`} 
                  className="flex-1 cursor-pointer leading-relaxed"
                >
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <div className="flex justify-between">
          <Button 
            variant="outline" 
            onClick={prevQuestion}
            disabled={currentQuestion === 0}
          >
            Previous
          </Button>
          
          <Button 
            onClick={nextQuestion}
            disabled={!canProceed()}
            className="min-w-[100px]"
          >
            {currentQuestion === WHO5_QUESTIONS.length - 1 ? 'Complete' : 'Next'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
