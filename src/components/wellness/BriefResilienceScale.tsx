
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle2, Info, TrendingUp } from 'lucide-react';

interface BRSResponse {
  question: number;
  value: number;
}

const BRS_QUESTIONS = [
  {
    id: 1,
    text: "I tend to bounce back quickly after hard times",
    isReversed: false
  },
  {
    id: 2,
    text: "I have a hard time making it through stressful events",
    isReversed: true
  },
  {
    id: 3,
    text: "It does not take me long to recover from a stressful event",
    isReversed: false
  },
  {
    id: 4,
    text: "It is hard for me to snap back when something bad happens",
    isReversed: true
  },
  {
    id: 5,
    text: "I usually come through difficult times with little trouble",
    isReversed: false
  },
  {
    id: 6,
    text: "I tend to take a long time to get over set-backs in my life",
    isReversed: true
  }
];

const RESPONSE_OPTIONS = [
  { value: 1, label: "Strongly Disagree" },
  { value: 2, label: "Disagree" },
  { value: 3, label: "Neutral" },
  { value: 4, label: "Agree" },
  { value: 5, label: "Strongly Agree" }
];

export function BriefResilienceScale() {
  const [responses, setResponses] = useState<BRSResponse[]>([]);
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
    if (currentQuestion < BRS_QUESTIONS.length - 1) {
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
    const totalScore = responses.reduce((sum, response) => {
      const question = BRS_QUESTIONS.find(q => q.id === response.question);
      let score = response.value;
      
      // Reverse score for negatively worded items
      if (question?.isReversed) {
        score = 6 - response.value;
      }
      
      return sum + score;
    }, 0);
    
    // Return average score
    return totalScore / BRS_QUESTIONS.length;
  };

  const getResilienceLevel = (score: number) => {
    if (score < 3.00) {
      return { 
        level: 'Low', 
        color: 'text-red-600', 
        bgColor: 'bg-red-50 border-red-200',
        description: 'Below average resilience',
        interpretation: 'You may find it challenging to bounce back from difficult situations. Consider developing coping strategies and seeking support when needed.'
      };
    } else if (score <= 4.30) {
      return { 
        level: 'Normal', 
        color: 'text-blue-600', 
        bgColor: 'bg-blue-50 border-blue-200',
        description: 'Average resilience',
        interpretation: 'You have typical resilience levels. You generally recover from setbacks at a normal pace and cope reasonably well with stress.'
      };
    } else {
      return { 
        level: 'High', 
        color: 'text-green-600', 
        bgColor: 'bg-green-50 border-green-200',
        description: 'Above average resilience',
        interpretation: 'You demonstrate strong resilience and recover quickly from adversity. You likely have effective coping strategies and mental flexibility.'
      };
    }
  };

  const getResilienceStrategies = (score: number) => {
    const baseStrategies = [
      "Practice mindfulness and stress-reduction techniques",
      "Build and maintain strong social connections",
      "Develop problem-solving skills",
      "Cultivate a growth mindset"
    ];

    if (score < 3.00) {
      return [
        "Focus on building self-compassion and self-care routines",
        "Consider professional counseling or therapy",
        "Start with small, manageable challenges to build confidence",
        ...baseStrategies
      ];
    } else if (score <= 4.30) {
      return [
        "Continue practicing healthy coping mechanisms",
        "Challenge yourself gradually to build resilience",
        ...baseStrategies,
        "Share your experiences with others who might benefit"
      ];
    } else {
      return [
        "Mentor others in developing resilience skills",
        "Continue to challenge yourself while maintaining balance",
        ...baseStrategies,
        "Consider leadership roles in helping others through difficulties"
      ];
    }
  };

  const progress = ((currentQuestion + 1) / BRS_QUESTIONS.length) * 100;
  const currentQuestionData = BRS_QUESTIONS[currentQuestion];

  if (isComplete) {
    const score = calculateScore();
    const resilience = getResilienceLevel(score);
    const strategies = getResilienceStrategies(score);

    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl font-bold">Brief Resilience Scale Results</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-4xl font-bold mb-2">{score.toFixed(2)}/5.00</div>
            <div className={`text-xl font-semibold ${resilience.color}`}>
              {resilience.level} Resilience
            </div>
            <p className="text-gray-600 mt-2">{resilience.description}</p>
          </div>

          <div className={`border rounded-lg p-4 ${resilience.bgColor}`}>
            <div className="flex items-start">
              <TrendingUp className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-800">Your Resilience Profile</h3>
                <p className="text-gray-700 mt-2">{resilience.interpretation}</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start">
              <Info className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-blue-800">Understanding Resilience Scores</h3>
                <div className="text-blue-700 mt-2 space-y-2 text-sm">
                  <p><strong>Score Interpretation:</strong></p>
                  <p>• 1.00-2.99: Low resilience (below average)</p>
                  <p>• 3.00-4.30: Normal resilience (average range)</p>
                  <p>• 4.31-5.00: High resilience (above average)</p>
                  <br />
                  <p><strong>About the BRS:</strong> The Brief Resilience Scale measures your ability to bounce back or recover from stress. Higher scores indicate greater resilience.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold mb-3">Strategies to Build Resilience:</h3>
            <ul className="space-y-2 text-sm">
              {strategies.map((strategy, index) => (
                <li key={index} className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  {strategy}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 className="font-semibold text-yellow-800 mb-2">Remember:</h3>
            <p className="text-yellow-700 text-sm">
              Resilience can be developed over time. Even if your current score is lower than you'd like, 
              with practice and the right strategies, you can build your capacity to bounce back from challenges.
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
            <CardTitle className="text-xl">Brief Resilience Scale (BRS)</CardTitle>
            <p className="text-sm text-gray-600 mt-1">
              Question {currentQuestion + 1} of {BRS_QUESTIONS.length}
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
          <h3 className="font-semibold text-lg mb-4">{currentQuestionData.text}</h3>
          <p className="text-sm text-gray-600 mb-4">
            Please indicate the extent to which you agree with each statement:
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
            {currentQuestion === BRS_QUESTIONS.length - 1 ? 'Complete' : 'Next'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
