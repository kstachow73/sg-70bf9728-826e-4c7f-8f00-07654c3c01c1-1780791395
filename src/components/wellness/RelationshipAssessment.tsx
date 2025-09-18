
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle2, Info, Heart, Users } from 'lucide-react';

interface RelationshipResponse {
  question: number;
  value: number;
}

const RELATIONSHIP_QUESTIONS = [
  {
    id: 1,
    text: "How satisfied are you with your relationship overall?"
  },
  {
    id: 2,
    text: "How well does your partner meet your needs?"
  },
  {
    id: 3,
    text: "How good is your relationship compared to most?"
  },
  {
    id: 4,
    text: "How often do you wish you hadn't gotten into this relationship?"
  },
  {
    id: 5,
    text: "To what extent has your relationship met your original expectations?"
  },
  {
    id: 6,
    text: "How much do you love your partner?"
  },
  {
    id: 7,
    text: "How many problems are there in your relationship?"
  },
  {
    id: 8,
    text: "How satisfied are you with the communication in your relationship?"
  },
  {
    id: 9,
    text: "How satisfied are you with the level of intimacy in your relationship?"
  },
  {
    id: 10,
    text: "How satisfied are you with how you and your partner resolve conflicts?"
  },
  {
    id: 11,
    text: "How satisfied are you with the amount of time you spend together?"
  },
  {
    id: 12,
    text: "How well do you and your partner support each other's goals?"
  },
  {
    id: 13,
    text: "How satisfied are you with the level of trust in your relationship?"
  },
  {
    id: 14,
    text: "How satisfied are you with your partner's level of commitment?"
  },
  {
    id: 15,
    text: "How likely is it that your relationship will be successful long-term?"
  }
];

const RESPONSE_OPTIONS = [
  { value: 1, label: "Very Dissatisfied / Not at all" },
  { value: 2, label: "Dissatisfied / Slightly" },
  { value: 3, label: "Neither Satisfied nor Dissatisfied / Somewhat" },
  { value: 4, label: "Satisfied / Mostly" },
  { value: 5, label: "Very Satisfied / Completely" }
];

// Questions that need reverse scoring
const REVERSE_SCORED = [4, 7]; // Questions about problems and regrets

export function RelationshipAssessment() {
  const [responses, setResponses] = useState<RelationshipResponse[]>([]);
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
    if (currentQuestion < RELATIONSHIP_QUESTIONS.length - 1) {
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
    return responses.reduce((sum, response) => {
      let score = response.value;
      // Reverse score for negative questions
      if (REVERSE_SCORED.includes(response.question)) {
        score = 6 - response.value;
      }
      return sum + score;
    }, 0);
  };

  const getSatisfactionLevel = (score: number) => {
    const maxScore = RELATIONSHIP_QUESTIONS.length * 5;
    const percentage = (score / maxScore) * 100;

    if (percentage < 40) {
      return { 
        level: 'Very Low', 
        color: 'text-red-600', 
        bgColor: 'bg-red-50 border-red-200',
        description: 'Very low relationship satisfaction',
        interpretation: 'Your relationship satisfaction is very low. Consider couples counseling or individual therapy to address relationship concerns.',
        percentage: Math.round(percentage)
      };
    } else if (percentage < 55) {
      return { 
        level: 'Low', 
        color: 'text-orange-600', 
        bgColor: 'bg-orange-50 border-orange-200',
        description: 'Low relationship satisfaction',
        interpretation: 'Your relationship satisfaction is below average. Working on communication and connection might be beneficial.',
        percentage: Math.round(percentage)
      };
    } else if (percentage < 70) {
      return { 
        level: 'Moderate', 
        color: 'text-yellow-600', 
        bgColor: 'bg-yellow-50 border-yellow-200',
        description: 'Moderate relationship satisfaction',
        interpretation: 'Your relationship satisfaction is in the moderate range. There may be areas for improvement.',
        percentage: Math.round(percentage)
      };
    } else if (percentage < 85) {
      return { 
        level: 'High', 
        color: 'text-blue-600', 
        bgColor: 'bg-blue-50 border-blue-200',
        description: 'High relationship satisfaction',
        interpretation: 'You have high relationship satisfaction. Continue nurturing your relationship while addressing any minor concerns.',
        percentage: Math.round(percentage)
      };
    } else {
      return { 
        level: 'Very High', 
        color: 'text-green-600', 
        bgColor: 'bg-green-50 border-green-200',
        description: 'Very high relationship satisfaction',
        interpretation: 'You have excellent relationship satisfaction. Your relationship is strong and fulfilling.',
        percentage: Math.round(percentage)
      };
    }
  };

  const getRecommendations = (score: number, level: string) => {
    const baseRecommendations = [
      "Maintain open and honest communication",
      "Make time for regular relationship check-ins",
      "Show appreciation and gratitude to your partner"
    ];

    if (level === 'Very Low' || level === 'Low') {
      return [
        "Consider couples counseling or relationship therapy",
        "Focus on improving communication skills",
        "Address major relationship concerns together",
        "Consider individual therapy if needed",
        ...baseRecommendations,
        "Set aside dedicated time for your relationship"
      ];
    } else if (level === 'Moderate') {
      return [
        "Work on specific areas of concern",
        "Consider relationship workshops or books",
        "Practice active listening with your partner",
        ...baseRecommendations,
        "Plan regular date nights or quality time",
        "Discuss future goals and expectations together"
      ];
    } else {
      return [
        "Continue your positive relationship practices",
        "Share your successful strategies with others",
        "Consider mentoring other couples",
        ...baseRecommendations,
        "Keep growing together and trying new experiences",
        "Maintain your relationship even during busy periods"
      ];
    }
  };

  const progress = ((currentQuestion + 1) / RELATIONSHIP_QUESTIONS.length) * 100;
  const currentQuestionData = RELATIONSHIP_QUESTIONS[currentQuestion];

  if (isComplete) {
    const score = calculateScore();
    const satisfaction = getSatisfactionLevel(score);
    const recommendations = getRecommendations(score, satisfaction.level);

    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl font-bold">Relationship Assessment Complete</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="flex justify-center space-x-8">
              <div>
                <div className="text-2xl font-bold text-gray-600">{score}/{RELATIONSHIP_QUESTIONS.length * 5}</div>
                <div className="text-sm text-gray-500">Total Score</div>
              </div>
              <div>
                <div className="text-4xl font-bold">{satisfaction.percentage}%</div>
                <div className="text-sm text-gray-500">Satisfaction</div>
              </div>
            </div>
            <div className={`text-xl font-semibold mt-4 ${satisfaction.color}`}>
              {satisfaction.level} Satisfaction
            </div>
            <p className="text-gray-600 mt-2">{satisfaction.description}</p>
          </div>

          <div className={`border rounded-lg p-4 ${satisfaction.bgColor}`}>
            <div className="flex items-start">
              <Heart className="h-5 w-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-800">Your Relationship Profile</h3>
                <p className="text-gray-700 mt-2">{satisfaction.interpretation}</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start">
              <Info className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-blue-800">Understanding Your Results</h3>
                <div className="text-blue-700 mt-2 space-y-2 text-sm">
                  <p><strong>Relationship Satisfaction Levels:</strong></p>
                  <p>• 85-100%: Very high satisfaction</p>
                  <p>• 70-84%: High satisfaction</p>
                  <p>• 55-69%: Moderate satisfaction</p>
                  <p>• 40-54%: Low satisfaction</p>
                  <p>• Below 40%: Very low satisfaction</p>
                  <br />
                  <p><strong>About this Assessment:</strong> This tool measures various aspects of relationship 
                  satisfaction including communication, intimacy, trust, commitment, and overall contentment.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold mb-3">Recommendations to Strengthen Your Relationship:</h3>
            <ul className="space-y-2 text-sm">
              {recommendations.map((recommendation, index) => (
                <li key={index} className="flex items-start">
                  <span className="w-2 h-2 bg-pink-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  {recommendation}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-start">
              <Users className="h-5 w-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-purple-800 mb-2">Remember:</h3>
                <p className="text-purple-700 text-sm">
                  Relationships require ongoing effort from both partners. This assessment provides a snapshot 
                  of your current satisfaction, but relationships naturally have ups and downs. Consider sharing 
                  these results with your partner to start a positive conversation about your relationship.
                </p>
              </div>
            </div>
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
            <CardTitle className="text-xl">Relationship Satisfaction Assessment</CardTitle>
            <p className="text-sm text-gray-600 mt-1">
              Question {currentQuestion + 1} of {RELATIONSHIP_QUESTIONS.length}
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
            {currentQuestion === RELATIONSHIP_QUESTIONS.length - 1 ? 'Complete' : 'Next'}
          </Button>
        </div>

        <div className="bg-pink-50 border border-pink-200 rounded-lg p-4">
          <div className="flex items-start">
            <Heart className="h-5 w-5 text-pink-500 mt-0.5 mr-3 flex-shrink-0" />
            <div>
              <p className="text-pink-800 text-sm">
                <strong>Relationship Focus:</strong> Think about your current romantic relationship 
                (spouse, partner, etc.) when answering these questions. Your honest responses will 
                help provide meaningful insights about your relationship satisfaction.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
