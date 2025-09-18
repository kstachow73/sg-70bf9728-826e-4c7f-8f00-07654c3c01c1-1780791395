
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle2, Info, AlertTriangle, Wine } from 'lucide-react';

interface AUDITResponse {
  question: number;
  value: number;
}

const AUDIT_QUESTIONS = [
  {
    id: 1,
    text: "How often do you have a drink containing alcohol?",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Monthly or less" },
      { value: 2, label: "2-4 times a month" },
      { value: 3, label: "2-3 times a week" },
      { value: 4, label: "4 or more times a week" }
    ]
  },
  {
    id: 2,
    text: "How many drinks containing alcohol do you have on a typical day when you are drinking?",
    options: [
      { value: 0, label: "1 or 2" },
      { value: 1, label: "3 or 4" },
      { value: 2, label: "5 or 6" },
      { value: 3, label: "7 to 9" },
      { value: 4, label: "10 or more" }
    ]
  },
  {
    id: 3,
    text: "How often do you have six or more drinks on one occasion?",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Less than monthly" },
      { value: 2, label: "Monthly" },
      { value: 3, label: "Weekly" },
      { value: 4, label: "Daily or almost daily" }
    ]
  },
  {
    id: 4,
    text: "How often during the last year have you found that you were not able to stop drinking once you had started?",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Less than monthly" },
      { value: 2, label: "Monthly" },
      { value: 3, label: "Weekly" },
      { value: 4, label: "Daily or almost daily" }
    ]
  },
  {
    id: 5,
    text: "How often during the last year have you failed to do what was normally expected of you because of drinking?",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Less than monthly" },
      { value: 2, label: "Monthly" },
      { value: 3, label: "Weekly" },
      { value: 4, label: "Daily or almost daily" }
    ]
  },
  {
    id: 6,
    text: "How often during the last year have you needed a first drink in the morning to get yourself going after a heavy drinking session?",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Less than monthly" },
      { value: 2, label: "Monthly" },
      { value: 3, label: "Weekly" },
      { value: 4, label: "Daily or almost daily" }
    ]
  },
  {
    id: 7,
    text: "How often during the last year have you had a feeling of guilt or remorse after drinking?",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Less than monthly" },
      { value: 2, label: "Monthly" },
      { value: 3, label: "Weekly" },
      { value: 4, label: "Daily or almost daily" }
    ]
  },
  {
    id: 8,
    text: "How often during the last year have you been unable to remember what happened the night before because of your drinking?",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Less than monthly" },
      { value: 2, label: "Monthly" },
      { value: 3, label: "Weekly" },
      { value: 4, label: "Daily or almost daily" }
    ]
  },
  {
    id: 9,
    text: "Have you or someone else been injured because of your drinking?",
    options: [
      { value: 0, label: "No" },
      { value: 2, label: "Yes, but not in the last year" },
      { value: 4, label: "Yes, during the last year" }
    ]
  },
  {
    id: 10,
    text: "Has a relative, friend, doctor, or other health care worker been concerned about your drinking or suggested you cut down?",
    options: [
      { value: 0, label: "No" },
      { value: 2, label: "Yes, but not in the last year" },
      { value: 4, label: "Yes, during the last year" }
    ]
  }
];

export function AUDITAssessment() {
  const [responses, setResponses] = useState<AUDITResponse[]>([]);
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
    if (currentQuestion < AUDIT_QUESTIONS.length - 1) {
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
    if (score <= 7) {
      return { 
        level: 'Low Risk', 
        color: 'text-green-600', 
        bgColor: 'bg-green-50 border-green-200',
        description: 'Low risk for alcohol use disorder',
        recommendation: 'Continue current drinking patterns and maintain awareness of alcohol consumption'
      };
    } else if (score <= 15) {
      return { 
        level: 'Hazardous Use', 
        color: 'text-yellow-600', 
        bgColor: 'bg-yellow-50 border-yellow-200',
        description: 'Hazardous or harmful alcohol use',
        recommendation: 'Consider reducing alcohol consumption and monitor drinking patterns'
      };
    } else if (score <= 19) {
      return { 
        level: 'Harmful Use', 
        color: 'text-orange-600', 
        bgColor: 'bg-orange-50 border-orange-200',
        description: 'Harmful alcohol use with likely dependence',
        recommendation: 'Strongly consider professional help and treatment options'
      };
    } else {
      return { 
        level: 'Severe Risk', 
        color: 'text-red-600', 
        bgColor: 'bg-red-50 border-red-200',
        description: 'High likelihood of alcohol dependence',
        recommendation: 'Immediate professional intervention and treatment recommended'
      };
    }
  };

  const getRecommendations = (score: number) => {
    const baseRecommendations = [
      "Be honest about your alcohol use with healthcare providers",
      "Consider tracking your drinking patterns",
      "Learn about alcohol's effects on health"
    ];

    if (score <= 7) {
      return [
        "Continue practicing responsible drinking habits",
        "Stay within recommended guidelines (14 units per week)",
        ...baseRecommendations,
        "Be aware of situations that might lead to increased drinking"
      ];
    } else if (score <= 15) {
      return [
        "Consider reducing alcohol consumption",
        "Avoid binge drinking (6+ drinks in one session)",
        "Seek brief counseling or intervention",
        ...baseRecommendations,
        "Consider alcohol-free days each week"
      ];
    } else if (score <= 19) {
      return [
        "Seek professional help from a healthcare provider",
        "Consider counseling or therapy for alcohol use",
        "Look into support groups (AA, SMART Recovery)",
        ...baseRecommendations,
        "Consider medically supervised detoxification if needed"
      ];
    } else {
      return [
        "Seek immediate professional treatment",
        "Consider inpatient or intensive outpatient programs",
        "Consult with an addiction specialist",
        "Involve family/friends in your recovery plan",
        ...baseRecommendations,
        "Consider medication-assisted treatment options"
      ];
    }
  };

  const progress = ((currentQuestion + 1) / AUDIT_QUESTIONS.length) * 100;
  const currentQuestionData = AUDIT_QUESTIONS[currentQuestion];

  if (isComplete) {
    const score = calculateScore();
    const riskLevel = getRiskLevel(score);
    const recommendations = getRecommendations(score);
    const isHighRisk = score > 15;

    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl font-bold">AUDIT Assessment Complete</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {isHighRisk && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start">
                <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-red-800">Professional Help Recommended</h3>
                  <p className="text-red-700 mt-1">
                    Your score indicates harmful alcohol use. Please consider speaking with a healthcare 
                    provider, addiction specialist, or calling a substance abuse helpline.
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
            <div className="text-4xl font-bold mb-2">{score}/40</div>
            <div className={`text-xl font-semibold ${riskLevel.color}`}>
              {riskLevel.level}
            </div>
            <p className="text-gray-600 mt-2">{riskLevel.description}</p>
          </div>

          <div className={`border rounded-lg p-4 ${riskLevel.bgColor}`}>
            <div className="flex items-start">
              <Wine className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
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
                <h3 className="font-semibold text-blue-800">Understanding AUDIT Scores</h3>
                <div className="text-blue-700 mt-2 space-y-2 text-sm">
                  <p><strong>Score Interpretation:</strong></p>
                  <p>• 0-7: Low risk</p>
                  <p>• 8-15: Hazardous use (risky drinking)</p>
                  <p>• 16-19: Harmful use (likely dependence)</p>
                  <p>• 20-40: High likelihood of dependence</p>
                  <br />
                  <p><strong>About AUDIT:</strong> The Alcohol Use Disorders Identification Test is a WHO-developed 
                  screening tool to identify persons with hazardous and harmful patterns of alcohol consumption.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold mb-3">Recommended Actions:</h3>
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
            <h3 className="font-semibold text-purple-800 mb-2">Remember:</h3>
            <p className="text-purple-700 text-sm">
              This assessment is a screening tool, not a diagnosis. Professional evaluation is needed 
              for proper diagnosis and treatment planning. Recovery is possible with proper support and treatment.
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
            <CardTitle className="text-xl">AUDIT - Alcohol Use Disorders Identification Test</CardTitle>
            <p className="text-sm text-gray-600 mt-1">
              Question {currentQuestion + 1} of {AUDIT_QUESTIONS.length}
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
          
          <RadioGroup
            value={responses.find(r => r.question === currentQuestion + 1)?.value.toString() || ""}
            onValueChange={(value) => handleResponse(currentQuestion + 1, parseInt(value))}
          >
            {currentQuestionData.options.map((option) => (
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
            {currentQuestion === AUDIT_QUESTIONS.length - 1 ? 'Complete' : 'Next'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
