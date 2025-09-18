
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle2, Info, AlertTriangle, Apple } from 'lucide-react';

interface SCOFFResponse {
  question: number;
  value: number;
}

const SCOFF_QUESTIONS = [
  {
    id: 1,
    text: "Do you make yourself Sick because you feel uncomfortably full?",
    description: "This includes making yourself vomit or using laxatives, diuretics, or other methods to eliminate food from your body."
  },
  {
    id: 2,
    text: "Do you worry you have lost Control over how much you eat?",
    description: "This refers to feeling like you cannot stop eating or control your eating behaviors, even when you want to."
  },
  {
    id: 3,
    text: "Have you recently lost more than One stone (14 pounds) in a 3-month period?",
    description: "This refers to significant weight loss over a relatively short period of time, whether intentional or not."
  },
  {
    id: 4,
    text: "Do you believe yourself to be Fat when others say you are too thin?",
    description: "This refers to a distorted perception of your body size or weight that differs significantly from others' perceptions."
  },
  {
    id: 5,
    text: "Would you say that Food dominates your life?",
    description: "This means thinking about food, eating, calories, or weight takes up a significant portion of your thoughts and affects your daily activities."
  }
];

const RESPONSE_OPTIONS = [
  { value: 0, label: "No" },
  { value: 1, label: "Yes" }
];

export function SCOFF_EatingDisorder() {
  const [responses, setResponses] = useState<SCOFFResponse[]>([]);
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
    if (currentQuestion < SCOFF_QUESTIONS.length - 1) {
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

  const calculateScore = () => {
    return responses.reduce((sum, response) => sum + response.value, 0);
  };

  const getRiskLevel = (score: number) => {
    if (score === 0) {
      return { 
        level: 'Low Risk', 
        color: 'text-green-600', 
        bgColor: 'bg-green-50 border-green-200',
        description: 'Low risk for eating disorder',
        recommendation: 'No current indication of eating disorder concerns. Continue maintaining healthy eating habits.'
      };
    } else if (score === 1) {
      return { 
        level: 'Some Concern', 
        color: 'text-yellow-600', 
        bgColor: 'bg-yellow-50 border-yellow-200',
        description: 'Some eating-related concerns',
        recommendation: 'Monitor eating patterns and consider discussing concerns with a healthcare provider if they persist.'
      };
    } else {
      return { 
        level: 'High Risk', 
        color: 'text-red-600', 
        bgColor: 'bg-red-50 border-red-200',
        description: 'High risk for eating disorder',
        recommendation: 'Professional evaluation strongly recommended. Consider seeking help from an eating disorder specialist.'
      };
    }
  };

  const getRecommendations = (score: number) => {
    const baseRecommendations = [
      "Maintain regular, balanced meals",
      "Practice intuitive and mindful eating",
      "Seek support from trusted friends and family",
      "Be kind to yourself and practice self-compassion"
    ];

    if (score === 0) {
      return [
        "Continue your healthy relationship with food",
        "Stay aware of any changes in eating patterns",
        ...baseRecommendations,
        "Support others who may be struggling with food concerns"
      ];
    } else if (score === 1) {
      return [
        "Monitor your eating patterns and thoughts about food",
        "Consider keeping a food and mood journal",
        "Talk to a trusted friend or family member about your concerns",
        ...baseRecommendations,
        "Consider consulting with a healthcare provider if concerns persist"
      ];
    } else {
      return [
        "Seek professional help from an eating disorder specialist",
        "Consider contacting the National Eating Disorders Association (NEDA)",
        "Don't try to handle this alone - reach out for support",
        "Focus on health rather than weight or appearance",
        ...baseRecommendations,
        "Consider therapy specializing in eating disorders"
      ];
    }
  };

  const progress = ((currentQuestion + 1) / SCOFF_QUESTIONS.length) * 100;
  const currentQuestionData = SCOFF_QUESTIONS[currentQuestion];

  if (isComplete) {
    const score = calculateScore();
    const riskLevel = getRiskLevel(score);
    const recommendations = getRecommendations(score);
    const isHighRisk = score >= 2;

    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl font-bold">SCOFF Assessment Complete</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {isHighRisk && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start">
                <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-red-800">Professional Evaluation Recommended</h3>
                  <p className="text-red-700 mt-1">
                    Your responses suggest possible eating disorder concerns. Please consider speaking with a 
                    healthcare provider or eating disorder specialist for proper evaluation and support.
                  </p>
                  <div className="mt-2 space-y-1 text-sm text-red-700">
                    <p>• National Eating Disorders Association: 1-800-931-2237</p>
                    <p>• Crisis Text Line: Text "NEDA" to 741741</p>
                    <p>• National Suicide Prevention Lifeline: 988</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="text-center">
            <div className="text-4xl font-bold mb-2">{score}/5</div>
            <div className={`text-xl font-semibold ${riskLevel.color}`}>
              {riskLevel.level}
            </div>
            <p className="text-gray-600 mt-2">{riskLevel.description}</p>
          </div>

          <div className={`border rounded-lg p-4 ${riskLevel.bgColor}`}>
            <div className="flex items-start">
              <Apple className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-800">Recommendation</h3>
                <p className="text-gray-700 mt-2">{riskLevel.recommendation}</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start">
              <Info className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-blue-800">Understanding SCOFF Scores</h3>
                <div className="text-blue-700 mt-2 space-y-2 text-sm">
                  <p><strong>Score Interpretation:</strong></p>
                  <p>• 0: Low risk for eating disorder</p>
                  <p>• 1: Some eating-related concerns</p>
                  <p>• 2+: High risk for eating disorder</p>
                  <br />
                  <p><strong>About SCOFF:</strong> The SCOFF questionnaire is a simple, reliable screening tool 
                  for eating disorders. It covers the key features of anorexia nervosa and bulimia nervosa. 
                  Two or more "yes" answers indicate a likely eating disorder and warrant professional evaluation.</p>
                  <br />
                  <p><strong>Remember:</strong> This is a screening tool, not a diagnosis. Professional evaluation 
                  is needed for proper assessment and treatment planning.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold mb-3">Recommended Next Steps:</h3>
            <ul className="space-y-2 text-sm">
              {recommendations.map((recommendation, index) => (
                <li key={index} className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  {recommendation}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h3 className="font-semibold text-purple-800 mb-2">Important Information:</h3>
            <ul className="text-purple-700 text-sm space-y-1">
              <li>• Eating disorders are serious but treatable mental health conditions</li>
              <li>• Recovery is possible with proper treatment and support</li>
              <li>• Early intervention leads to better outcomes</li>
              <li>• You are not alone - help and support are available</li>
            </ul>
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
            <CardTitle className="text-xl">SCOFF Eating Disorder Questionnaire</CardTitle>
            <p className="text-sm text-gray-600 mt-1">
              Question {currentQuestion + 1} of {SCOFF_QUESTIONS.length}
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
          <h3 className="font-semibold text-lg mb-3">{currentQuestionData.text}</h3>
          <p className="text-sm text-gray-600 mb-4">{currentQuestionData.description}</p>
          
          <RadioGroup
            value={responses.find(r => r.question === currentQuestion + 1)?.value.toString() || ""}
            onValueChange={(value) => handleResponse(currentQuestion + 1, parseInt(value))}
          >
            {RESPONSE_OPTIONS.map((option) => (
              <div key={option.value} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white transition-colors">
                <RadioGroupItem value={option.value.toString()} id={`option-${option.value}`} />
                <Label 
                  htmlFor={`option-${option.value}`} 
                  className="flex-1 cursor-pointer leading-relaxed font-medium"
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
            {currentQuestion === SCOFF_QUESTIONS.length - 1 ? 'Complete' : 'Next'}
          </Button>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start">
            <Info className="h-5 w-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
            <div>
              <p className="text-yellow-800 text-sm">
                <strong>Confidential Assessment:</strong> This screening is completely confidential and 
                designed to help identify potential eating disorder concerns. Please answer honestly for 
                the most accurate results. This is not a substitute for professional medical advice.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
