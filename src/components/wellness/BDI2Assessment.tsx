
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle2, AlertTriangle, Info } from 'lucide-react';

interface BDIResponse {
  question: number;
  value: number;
}

const BDI2_QUESTIONS = [
  {
    id: 1,
    text: "Sadness",
    options: [
      "I do not feel sad",
      "I feel sad much of the time",
      "I am sad all the time",
      "I am so sad or unhappy that I can't stand it"
    ]
  },
  {
    id: 2,
    text: "Pessimism",
    options: [
      "I am not discouraged about my future",
      "I feel more discouraged about my future than I used to be",
      "I do not expect things to work out for me",
      "I feel my future is hopeless and will only get worse"
    ]
  },
  {
    id: 3,
    text: "Past Failure",
    options: [
      "I do not feel like a failure",
      "I have failed more than I should have",
      "As I look back, I see a lot of failures",
      "I feel I am a total failure as a person"
    ]
  },
  {
    id: 4,
    text: "Loss of Pleasure",
    options: [
      "I get as much pleasure as I ever did from the things I enjoy",
      "I don't enjoy things as much as I used to",
      "I get very little pleasure from the things I used to enjoy",
      "I can't get any pleasure from the things I used to enjoy"
    ]
  },
  {
    id: 5,
    text: "Guilty Feelings",
    options: [
      "I don't feel particularly guilty",
      "I feel guilty over many things I have done or should have done",
      "I feel quite guilty most of the time",
      "I feel guilty all of the time"
    ]
  },
  {
    id: 6,
    text: "Punishment Feelings",
    options: [
      "I don't feel I am being punished",
      "I feel I may be punished",
      "I expect to be punished",
      "I feel I am being punished"
    ]
  },
  {
    id: 7,
    text: "Self-Dislike",
    options: [
      "I feel the same about myself as ever",
      "I have lost confidence in myself",
      "I am disappointed in myself",
      "I dislike myself"
    ]
  },
  {
    id: 8,
    text: "Self-Criticalness",
    options: [
      "I don't criticize or blame myself more than usual",
      "I am more critical of myself than I used to be",
      "I criticize myself for all of my faults",
      "I blame myself for everything bad that happens"
    ]
  },
  {
    id: 9,
    text: "Suicidal Thoughts or Wishes",
    options: [
      "I don't have any thoughts of killing myself",
      "I have thoughts of killing myself, but I would not carry them out",
      "I would like to kill myself",
      "I would kill myself if I had the chance"
    ]
  },
  {
    id: 10,
    text: "Crying",
    options: [
      "I don't cry anymore than I used to",
      "I cry more than I used to",
      "I cry over every little thing",
      "I feel like crying, but I can't"
    ]
  },
  {
    id: 11,
    text: "Agitation",
    options: [
      "I am no more restless or wound up than usual",
      "I feel more restless or wound up than usual",
      "I am so restless or agitated that it's hard to stay still",
      "I am so restless or agitated that I have to keep moving or doing something"
    ]
  },
  {
    id: 12,
    text: "Loss of Interest",
    options: [
      "I have not lost interest in other people or activities",
      "I am less interested in other people or things than before",
      "I have lost most of my interest in other people or things",
      "It's hard to get interested in anything"
    ]
  },
  {
    id: 13,
    text: "Indecisiveness",
    options: [
      "I make decisions about as well as ever",
      "I find it more difficult to make decisions than usual",
      "I have much greater difficulty in making decisions than I used to",
      "I have trouble making any decisions"
    ]
  },
  {
    id: 14,
    text: "Worthlessness",
    options: [
      "I do not feel I am worthless",
      "I don't consider myself as worthwhile and useful as I used to",
      "I feel more worthless as compared to other people",
      "I feel utterly worthless"
    ]
  },
  {
    id: 15,
    text: "Loss of Energy",
    options: [
      "I have as much energy as ever",
      "I have less energy than I used to have",
      "I don't have enough energy to do very much",
      "I don't have enough energy to do anything"
    ]
  },
  {
    id: 16,
    text: "Changes in Sleeping Pattern",
    options: [
      "I have not experienced any change in my sleeping pattern",
      "I sleep somewhat more/less than usual",
      "I sleep a lot more/less than usual",
      "I sleep most of the day / I wake up 1-2 hours early and can't get back to sleep"
    ]
  },
  {
    id: 17,
    text: "Irritability",
    options: [
      "I am no more irritable than usual",
      "I am more irritable than usual",
      "I am much more irritable than usual",
      "I am irritable all the time"
    ]
  },
  {
    id: 18,
    text: "Changes in Appetite",
    options: [
      "I have not experienced any change in my appetite",
      "My appetite is somewhat less/greater than usual",
      "My appetite is much less/greater than usual",
      "I have no appetite at all / I crave food all the time"
    ]
  },
  {
    id: 19,
    text: "Concentration Difficulty",
    options: [
      "I can concentrate as well as ever",
      "I can't concentrate as well as usual",
      "It's hard to keep my mind on anything for very long",
      "I find I can't concentrate on anything"
    ]
  },
  {
    id: 20,
    text: "Tiredness or Fatigue",
    options: [
      "I am no more tired or fatigued than usual",
      "I get more tired or fatigued more easily than usual",
      "I am too tired or fatigued to do a lot of the things I used to do",
      "I am too tired or fatigued to do most of the things I used to do"
    ]
  },
  {
    id: 21,
    text: "Loss of Interest in Sex",
    options: [
      "I have not noticed any recent change in my interest in sex",
      "I am less interested in sex than I used to be",
      "I am much less interested in sex now",
      "I have lost interest in sex completely"
    ]
  }
];

export function BDI2Assessment() {
  const [responses, setResponses] = useState<BDIResponse[]>([]);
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
    if (currentQuestion < BDI2_QUESTIONS.length - 1) {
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

  const getScoreInterpretation = (score: number) => {
    if (score <= 13) return { level: 'Minimal', color: 'text-green-600', description: 'Minimal depression symptoms' };
    if (score <= 19) return { level: 'Mild', color: 'text-yellow-600', description: 'Mild depression symptoms' };
    if (score <= 28) return { level: 'Moderate', color: 'text-orange-600', description: 'Moderate depression symptoms' };
    return { level: 'Severe', color: 'text-red-600', description: 'Severe depression symptoms' };
  };

  const hasHighRiskResponse = () => {
    const suicidalResponse = responses.find(r => r.question === 9);
    return suicidalResponse && suicidalResponse.value >= 1;
  };

  const progress = ((currentQuestion + 1) / BDI2_QUESTIONS.length) * 100;
  const currentQuestionData = BDI2_QUESTIONS[currentQuestion];

  if (isComplete) {
    const score = calculateScore();
    const interpretation = getScoreInterpretation(score);
    const showHighRiskAlert = hasHighRiskResponse();

    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl font-bold">BDI-II Assessment Complete</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {showHighRiskAlert && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start">
                <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-red-800">Immediate Support Recommended</h3>
                  <p className="text-red-700 mt-1">
                    Your responses indicate thoughts of self-harm. Please reach out for immediate support:
                  </p>
                  <div className="mt-2 space-y-1 text-sm text-red-700">
                    <p>• National Suicide Prevention Lifeline: 988</p>
                    <p>• Crisis Text Line: Text HOME to 741741</p>
                    <p>• Emergency Services: 911</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="text-center">
            <div className="text-4xl font-bold mb-2">{score}/63</div>
            <div className={`text-xl font-semibold ${interpretation.color}`}>
              {interpretation.level} Depression
            </div>
            <p className="text-gray-600 mt-2">{interpretation.description}</p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start">
              <Info className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-blue-800">Understanding Your Results</h3>
                <div className="text-blue-700 mt-2 space-y-2 text-sm">
                  <p><strong>BDI-II Score Ranges:</strong></p>
                  <p>• 0-13: Minimal depression</p>
                  <p>• 14-19: Mild depression</p>
                  <p>• 20-28: Moderate depression</p>
                  <p>• 29-63: Severe depression</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold mb-3">Recommended Next Steps:</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Share these results with a mental health professional
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Consider scheduling an appointment for further evaluation
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Monitor your symptoms and complete follow-up assessments
              </li>
              {interpretation.level !== 'Minimal' && (
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Explore therapy or counseling options
                </li>
              )}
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
            <CardTitle className="text-xl">Beck Depression Inventory-II (BDI-II)</CardTitle>
            <p className="text-sm text-gray-600 mt-1">
              Question {currentQuestion + 1} of {BDI2_QUESTIONS.length}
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
            Select the statement that best describes how you have been feeling during the past two weeks, including today:
          </p>
          
          <RadioGroup
            value={responses.find(r => r.question === currentQuestion + 1)?.value.toString() || ""}
            onValueChange={(value) => handleResponse(currentQuestion + 1, parseInt(value))}
          >
            {currentQuestionData.options.map((option, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white transition-colors">
                <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                <Label 
                  htmlFor={`option-${index}`} 
                  className="flex-1 cursor-pointer leading-relaxed"
                >
                  {option}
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
            {currentQuestion === BDI2_QUESTIONS.length - 1 ? 'Complete' : 'Next'}
          </Button>
        </div>

        {currentQuestion + 1 === 9 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-start">
              <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <p className="text-yellow-800 text-sm">
                  <strong>Important:</strong> If you are having thoughts of self-harm, please reach out for immediate support. 
                  National Suicide Prevention Lifeline: 988 or Emergency Services: 911
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
