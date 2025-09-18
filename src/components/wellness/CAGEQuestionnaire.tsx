
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle2, Info, AlertTriangle, Shield } from 'lucide-react';

interface CAGEResponse {
  question: number;
  value: number;
}

const CAGE_QUESTIONS = [
  {
    id: 1,
    text: "Have you ever felt you should Cut down on your drinking?",
    description: "This includes times when others have suggested you drink less or you've thought about reducing your alcohol consumption."
  },
  {
    id: 2,
    text: "Have people Annoyed you by criticizing your drinking?",
    description: "This includes family, friends, coworkers, or anyone who has expressed concern about your alcohol use."
  },
  {
    id: 3,
    text: "Have you ever felt bad or Guilty about your drinking?",
    description: "This includes feelings of remorse, shame, or regret about things you've done while drinking or about your drinking habits."
  },
  {
    id: 4,
    text: "Have you ever had a drink first thing in the morning to steady your nerves or get rid of a hangover (Eye-opener)?",
    description: "This refers to drinking alcohol upon waking or early in the day to feel better or function normally."
  }
];

const RESPONSE_OPTIONS = [
  { value: 0, label: "No" },
  { value: 1, label: "Yes" }
];

export function CAGEQuestionnaire() {
  const [responses, setResponses] = useState<CAGEResponse[]>([]);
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
    if (currentQuestion < CAGE_QUESTIONS.length - 1) {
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
        description: 'No indication of alcohol problems',
        recommendation: 'Continue responsible drinking habits and maintain awareness'
      };
    } else if (score === 1) {
      return { 
        level: 'Low-Moderate Risk', 
        color: 'text-yellow-600', 
        bgColor: 'bg-yellow-50 border-yellow-200',
        description: 'Possible alcohol-related concerns',
        recommendation: 'Consider evaluating your drinking patterns and discussing with a healthcare provider'
      };
    } else if (score === 2) {
      return { 
        level: 'Moderate-High Risk', 
        color: 'text-orange-600', 
        bgColor: 'bg-orange-50 border-orange-200',
        description: 'Likely alcohol use problems',
        recommendation: 'Professional evaluation strongly recommended'
      };
    } else {
      return { 
        level: 'High Risk', 
        color: 'text-red-600', 
        bgColor: 'bg-red-50 border-red-200',
        description: 'Strong indication of alcohol use disorder',
        recommendation: 'Immediate professional intervention recommended'
      };
    }
  };

  const getRecommendations = (score: number) => {
    const baseRecommendations = [
      "Be honest with healthcare providers about alcohol use",
      "Consider keeping a drinking diary",
      "Learn about alcohol's effects on health and relationships"
    ];

    if (score === 0) {
      return [
        "Continue current responsible drinking practices",
        "Stay within recommended guidelines",
        ...baseRecommendations,
        "Be aware of changes in drinking patterns over time"
      ];
    } else if (score === 1) {
      return [
        "Monitor your drinking patterns closely",
        "Consider reducing alcohol consumption",
        "Discuss concerns with a healthcare provider",
        ...baseRecommendations,
        "Consider alcohol-free days each week"
      ];
    } else if (score === 2) {
      return [
        "Seek professional evaluation for alcohol use",
        "Consider brief intervention or counseling",
        "Look into support groups or resources",
        ...baseRecommendations,
        "Avoid situations that trigger heavy drinking"
      ];
    } else {
      return [
        "Seek immediate professional help",
        "Consider addiction treatment programs",
        "Contact your healthcare provider or addiction specialist",
        "Involve supportive family and friends",
        ...baseRecommendations,
        "Consider inpatient or intensive outpatient treatment"
      ];
    }
  };

  const progress = ((currentQuestion + 1) / CAGE_QUESTIONS.length) * 100;
  const currentQuestionData = CAGE_QUESTIONS[currentQuestion];

  if (isComplete) {
    const score = calculateScore();
    const riskLevel = getRiskLevel(score);
    const recommendations = getRecommendations(score);
    const needsHelp = score >= 2;

    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl font-bold">CAGE Questionnaire Complete</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {needsHelp && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start">
                <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-red-800">Professional Evaluation Recommended</h3>
                  <p className="text-red-700 mt-1">
                    Your responses suggest alcohol use concerns. Please consider speaking with a healthcare 
                    provider or addiction specialist for proper evaluation and support.
                  </p>
                  <div className="mt-2 space-y-1 text-sm text-red-700">
                    <p>• SAMHSA National Helpline: 1-800-662-4357</p>
                    <p>• National Suicide Prevention Lifeline: 988</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="text-center">
            <div className="text-4xl font-bold mb-2">{score}/4</div>
            <div className={`text-xl font-semibold ${riskLevel.color}`}>
              {riskLevel.level}
            </div>
            <p className="text-gray-600 mt-2">{riskLevel.description}</p>
          </div>

          <div className={`border rounded-lg p-4 ${riskLevel.bgColor}`}>
            <div className="flex items-start">
              <Shield className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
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
                <h3 className="font-semibold text-blue-800">Understanding CAGE Scores</h3>
                <div className="text-blue-700 mt-2 space-y-2 text-sm">
                  <p><strong>Score Interpretation:</strong></p>
                  <p>• 0: No indication of alcohol problems</p>
                  <p>• 1: Possible alcohol-related concerns</p>
                  <p>• 2: Likely alcohol use problems</p>
                  <p>• 3-4: Strong indication of alcohol use disorder</p>
                  <br />
                  <p><strong>About CAGE:</strong> The CAGE questionnaire is a widely used screening tool 
                  for identifying potential alcohol use disorders. It's simple but effective, with scores 
                  of 2 or higher indicating a need for further evaluation.</p>
                  <br />
                  <p><strong>Sensitivity:</strong> The CAGE is particularly good at identifying alcohol 
                  dependence and abuse, with a score of 2+ having high sensitivity for alcohol use disorders.</p>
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

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="font-semibold text-green-800 mb-2">Important Notes:</h3>
            <ul className="text-green-700 text-sm space-y-1">
              <li>• This is a screening tool, not a diagnosis</li>
              <li>• Professional evaluation is needed for proper assessment</li>
              <li>• Recovery is possible with appropriate support and treatment</li>
              <li>• Early intervention leads to better outcomes</li>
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
            <CardTitle className="text-xl">CAGE Questionnaire</CardTitle>
            <p className="text-sm text-gray-600 mt-1">
              Question {currentQuestion + 1} of {CAGE_QUESTIONS.length}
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
            {currentQuestion === CAGE_QUESTIONS.length - 1 ? 'Complete' : 'Next'}
          </Button>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start">
            <Info className="h-5 w-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
            <div>
              <p className="text-yellow-800 text-sm">
                <strong>Confidential Screening:</strong> Your responses are completely confidential. 
                This assessment helps identify potential alcohol-related concerns and is not a substitute for professional medical advice.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
