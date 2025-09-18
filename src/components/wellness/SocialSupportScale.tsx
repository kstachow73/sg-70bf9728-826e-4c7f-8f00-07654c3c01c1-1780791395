
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle2, Info, Users, Heart } from 'lucide-react';

interface SocialSupportResponse {
  question: number;
  value: number;
}

const SOCIAL_SUPPORT_QUESTIONS = [
  {
    id: 1,
    text: "There is a special person who is around when I am in need",
    category: "Significant Other"
  },
  {
    id: 2,
    text: "There is a special person with whom I can share my joys and sorrows",
    category: "Significant Other"
  },
  {
    id: 3,
    text: "My family really tries to help me",
    category: "Family"
  },
  {
    id: 4,
    text: "I get the emotional help and support I need from my family",
    category: "Family"
  },
  {
    id: 5,
    text: "I have a special person who is a real source of comfort to me",
    category: "Significant Other"
  },
  {
    id: 6,
    text: "My friends really try to help me",
    category: "Friends"
  },
  {
    id: 7,
    text: "I can count on my friends when things go wrong",
    category: "Friends"
  },
  {
    id: 8,
    text: "I can talk about my problems with my family",
    category: "Family"
  },
  {
    id: 9,
    text: "I have friends with whom I can share my joys and sorrows",
    category: "Friends"
  },
  {
    id: 10,
    text: "There is a special person in my life who cares about my feelings",
    category: "Significant Other"
  },
  {
    id: 11,
    text: "My family is willing to help me make decisions",
    category: "Family"
  },
  {
    id: 12,
    text: "I can talk about my problems with my friends",
    category: "Friends"
  }
];

const RESPONSE_OPTIONS = [
  { value: 1, label: "Very Strongly Disagree" },
  { value: 2, label: "Strongly Disagree" },
  { value: 3, label: "Mildly Disagree" },
  { value: 4, label: "Neutral" },
  { value: 5, label: "Mildly Agree" },
  { value: 6, label: "Strongly Agree" },
  { value: 7, label: "Very Strongly Agree" }
];

export function SocialSupportScale() {
  const [responses, setResponses] = useState<SocialSupportResponse[]>([]);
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
    if (currentQuestion < SOCIAL_SUPPORT_QUESTIONS.length - 1) {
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

  const calculateScores = () => {
    const totalScore = responses.reduce((sum, response) => sum + response.value, 0);
    
    const significantOtherScore = responses
      .filter(r => SOCIAL_SUPPORT_QUESTIONS.find(q => q.id === r.question)?.category === "Significant Other")
      .reduce((sum, response) => sum + response.value, 0);
    
    const familyScore = responses
      .filter(r => SOCIAL_SUPPORT_QUESTIONS.find(q => q.id === r.question)?.category === "Family")
      .reduce((sum, response) => sum + response.value, 0);
    
    const friendsScore = responses
      .filter(r => SOCIAL_SUPPORT_QUESTIONS.find(q => q.id === r.question)?.category === "Friends")
      .reduce((sum, response) => sum + response.value, 0);

    return {
      total: totalScore,
      significantOther: significantOtherScore,
      family: familyScore,
      friends: friendsScore
    };
  };

  const getSupportLevel = (score: number, maxScore: number) => {
    const percentage = (score / maxScore) * 100;

    if (percentage < 40) {
      return { 
        level: 'Low', 
        color: 'text-red-600', 
        bgColor: 'bg-red-50 border-red-200',
        description: 'Low social support'
      };
    } else if (percentage < 60) {
      return { 
        level: 'Moderate', 
        color: 'text-orange-600', 
        bgColor: 'bg-orange-50 border-orange-200',
        description: 'Moderate social support'
      };
    } else if (percentage < 80) {
      return { 
        level: 'Good', 
        color: 'text-blue-600', 
        bgColor: 'bg-blue-50 border-blue-200',
        description: 'Good social support'
      };
    } else {
      return { 
        level: 'High', 
        color: 'text-green-600', 
        bgColor: 'bg-green-50 border-green-200',
        description: 'High social support'
      };
    }
  };

  const getRecommendations = (totalLevel: string) => {
    const baseRecommendations = [
      "Maintain regular contact with supportive people",
      "Express gratitude to those who support you",
      "Be willing to ask for help when needed",
      "Offer support to others in your network"
    ];

    if (totalLevel === 'Low') {
      return [
        "Consider joining community groups or organizations",
        "Volunteer for causes you care about to meet like-minded people",
        "Reach out to old friends or acquaintances",
        "Consider counseling to work on relationship skills",
        ...baseRecommendations,
        "Practice social skills in low-pressure situations"
      ];
    } else if (totalLevel === 'Moderate') {
      return [
        "Work on deepening existing relationships",
        "Practice being more open about your needs",
        "Consider expanding your social circle gradually",
        ...baseRecommendations,
        "Join activities aligned with your interests",
        "Work on communication skills"
      ];
    } else {
      return [
        "Continue nurturing your strong support network",
        "Consider being a mentor or supporter to others",
        "Help connect others who might benefit from support",
        ...baseRecommendations,
        "Share your strategies for building social support",
        "Maintain balance between giving and receiving support"
      ];
    }
  };

  const progress = ((currentQuestion + 1) / SOCIAL_SUPPORT_QUESTIONS.length) * 100;
  const currentQuestionData = SOCIAL_SUPPORT_QUESTIONS[currentQuestion];

  if (isComplete) {
    const scores = calculateScores();
    const totalLevel = getSupportLevel(scores.total, SOCIAL_SUPPORT_QUESTIONS.length * 7);
    const soLevel = getSupportLevel(scores.significantOther, 4 * 7);
    const familyLevel = getSupportLevel(scores.family, 4 * 7);
    const friendsLevel = getSupportLevel(scores.friends, 4 * 7);
    const recommendations = getRecommendations(totalLevel.level);

    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl font-bold">Social Support Assessment Complete</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-4xl font-bold mb-2">{scores.total}/{SOCIAL_SUPPORT_QUESTIONS.length * 7}</div>
            <div className={`text-xl font-semibold ${totalLevel.color}`}>
              {totalLevel.level} Social Support
            </div>
            <p className="text-gray-600 mt-2">{totalLevel.description}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className={`border rounded-lg p-4 ${soLevel.bgColor}`}>
              <h3 className="font-semibold text-center">Significant Other</h3>
              <div className="text-center mt-2">
                <div className="text-2xl font-bold">{scores.significantOther}/28</div>
                <div className={`text-sm ${soLevel.color}`}>{soLevel.level}</div>
              </div>
            </div>
            <div className={`border rounded-lg p-4 ${familyLevel.bgColor}`}>
              <h3 className="font-semibold text-center">Family</h3>
              <div className="text-center mt-2">
                <div className="text-2xl font-bold">{scores.family}/28</div>
                <div className={`text-sm ${familyLevel.color}`}>{familyLevel.level}</div>
              </div>
            </div>
            <div className={`border rounded-lg p-4 ${friendsLevel.bgColor}`}>
              <h3 className="font-semibold text-center">Friends</h3>
              <div className="text-center mt-2">
                <div className="text-2xl font-bold">{scores.friends}/28</div>
                <div className={`text-sm ${friendsLevel.color}`}>{friendsLevel.level}</div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start">
              <Info className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-blue-800">Understanding Your Results</h3>
                <div className="text-blue-700 mt-2 space-y-2 text-sm">
                  <p><strong>Social Support Categories:</strong></p>
                  <p>• <strong>Significant Other:</strong> Support from a romantic partner, spouse, or close companion</p>
                  <p>• <strong>Family:</strong> Support from family members and relatives</p>
                  <p>• <strong>Friends:</strong> Support from friends and peers</p>
                  <br />
                  <p><strong>About Social Support:</strong> Strong social support is linked to better mental health, 
                  reduced stress, improved physical health, and greater life satisfaction. Different types of support 
                  serve different functions in our lives.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold mb-3">Strategies to Build Social Support:</h3>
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
            <div className="flex items-start">
              <Heart className="h-5 w-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-green-800 mb-2">Benefits of Social Support:</h3>
                <p className="text-green-700 text-sm">
                  Strong social support networks help buffer against stress, provide emotional comfort, 
                  offer practical assistance, and contribute to overall well-being. Quality of relationships 
                  is often more important than quantity.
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
            <CardTitle className="text-xl">Multidimensional Scale of Perceived Social Support</CardTitle>
            <p className="text-sm text-gray-600 mt-1">
              Question {currentQuestion + 1} of {SOCIAL_SUPPORT_QUESTIONS.length}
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
          <div className="flex items-center mb-2">
            <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded">
              {currentQuestionData.category}
            </span>
          </div>
          <h3 className="font-semibold text-lg mb-4">{currentQuestionData.text}</h3>
          <p className="text-sm text-gray-600 mb-4">
            Please indicate how much you agree or disagree with this statement:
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
            {currentQuestion === SOCIAL_SUPPORT_QUESTIONS.length - 1 ? 'Complete' : 'Next'}
          </Button>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="flex items-start">
            <Users className="h-5 w-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
            <div>
              <p className="text-purple-800 text-sm">
                <strong>About This Assessment:</strong> This scale measures your perceived social support 
                from three sources: significant others, family, and friends. Think about the support 
                you feel you have available, not necessarily what you use regularly.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
