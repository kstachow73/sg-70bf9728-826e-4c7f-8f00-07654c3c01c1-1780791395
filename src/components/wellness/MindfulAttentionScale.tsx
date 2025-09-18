
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle2, Info, Brain, Lightbulb } from 'lucide-react';

interface MindfulResponse {
  question: number;
  value: number;
}

const MINDFUL_QUESTIONS = [
  {
    id: 1,
    text: "I could be experiencing some emotion and not be conscious of it until some time later",
    isReversed: true
  },
  {
    id: 2,
    text: "I break or spill things because of carelessness, not paying attention, or thinking of something else",
    isReversed: true
  },
  {
    id: 3,
    text: "I find it difficult to stay focused on what's happening in the present",
    isReversed: true
  },
  {
    id: 4,
    text: "I tend to walk quickly to get where I'm going without paying attention to what I experience along the way",
    isReversed: true
  },
  {
    id: 5,
    text: "I tend not to notice feelings of physical tension or discomfort until they really grab my attention",
    isReversed: true
  },
  {
    id: 6,
    text: "I forget a person's name almost as soon as I've been told it for the first time",
    isReversed: true
  },
  {
    id: 7,
    text: "It seems I am 'running on automatic' without much awareness of what I'm doing",
    isReversed: true
  },
  {
    id: 8,
    text: "I rush through activities without being really attentive to them",
    isReversed: true
  },
  {
    id: 9,
    text: "I get so focused on the goal I want to achieve that I lose touch with what I am doing right now to get there",
    isReversed: true
  },
  {
    id: 10,
    text: "I do jobs or tasks automatically, without being aware of what I'm doing",
    isReversed: true
  },
  {
    id: 11,
    text: "I find myself listening to someone with one ear, doing something else at the same time",
    isReversed: true
  },
  {
    id: 12,
    text: "I drive places on 'automatic pilot' and then wonder why I went there",
    isReversed: true
  },
  {
    id: 13,
    text: "I find myself preoccupied with the future or the past",
    isReversed: true
  },
  {
    id: 14,
    text: "I find myself doing things without paying attention",
    isReversed: true
  },
  {
    id: 15,
    text: "I snack without being aware that I'm eating",
    isReversed: true
  }
];

const RESPONSE_OPTIONS = [
  { value: 1, label: "Almost Always" },
  { value: 2, label: "Very Frequently" },
  { value: 3, label: "Somewhat Frequently" },
  { value: 4, label: "Somewhat Infrequently" },
  { value: 5, label: "Very Infrequently" },
  { value: 6, label: "Almost Never" }
];

export function MindfulAttentionScale() {
  const [responses, setResponses] = useState<MindfulResponse[]>([]);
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
    if (currentQuestion < MINDFUL_QUESTIONS.length - 1) {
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
      const question = MINDFUL_QUESTIONS.find(q => q.id === response.question);
      let score = response.value;
      
      // All questions are reverse-scored (higher numbers = more mindful)
      // No need to reverse since the response options already reflect this
      
      return sum + score;
    }, 0);
    
    return totalScore;
  };

  const getMindfulnessLevel = (score: number) => {
    const maxScore = MINDFUL_QUESTIONS.length * 6;
    const percentage = (score / maxScore) * 100;

    if (percentage < 40) {
      return { 
        level: 'Low Mindfulness', 
        color: 'text-red-600', 
        bgColor: 'bg-red-50 border-red-200',
        description: 'Low dispositional mindfulness',
        interpretation: 'You may often find yourself on "autopilot" and less aware of present moment experiences. Mindfulness practices could be very beneficial for you.',
        percentage: Math.round(percentage)
      };
    } else if (percentage < 55) {
      return { 
        level: 'Below Average', 
        color: 'text-orange-600', 
        bgColor: 'bg-orange-50 border-orange-200',
        description: 'Below average mindfulness',
        interpretation: 'Your mindfulness levels are somewhat below average. You may benefit from incorporating mindfulness practices into your daily routine.',
        percentage: Math.round(percentage)
      };
    } else if (percentage < 70) {
      return { 
        level: 'Average', 
        color: 'text-blue-600', 
        bgColor: 'bg-blue-50 border-blue-200',
        description: 'Average mindfulness levels',
        interpretation: 'You have typical mindfulness levels. You are sometimes present and sometimes distracted, which is normal for most people.',
        percentage: Math.round(percentage)
      };
    } else if (percentage < 85) {
      return { 
        level: 'Above Average', 
        color: 'text-green-600', 
        bgColor: 'bg-green-50 border-green-200',
        description: 'Above average mindfulness',
        interpretation: 'You demonstrate good mindful awareness and tend to stay present in your daily activities more often than most people.',
        percentage: Math.round(percentage)
      };
    } else {
      return { 
        level: 'High Mindfulness', 
        color: 'text-purple-600', 
        bgColor: 'bg-purple-50 border-purple-200',
        description: 'High dispositional mindfulness',
        interpretation: 'You have excellent mindful awareness and consistently stay present and attentive in your daily life. This is a significant strength.',
        percentage: Math.round(percentage)
      };
    }
  };

  const getMindfulnessStrategies = (percentage: number) => {
    const baseStrategies = [
      "Practice daily meditation or mindfulness exercises",
      "Use mindfulness bells or reminders throughout the day",
      "Practice mindful breathing during transitions",
      "Engage in mindful eating and walking"
    ];

    if (percentage < 40) {
      return [
        "Start with just 5 minutes of daily mindfulness practice",
        "Use guided meditation apps or resources",
        "Practice single-tasking instead of multitasking",
        "Set reminders to check in with yourself throughout the day",
        ...baseStrategies,
        "Consider joining a mindfulness group or class"
      ];
    } else if (percentage < 55) {
      return [
        "Establish a regular mindfulness practice",
        "Practice mindful awareness during routine activities",
        "Reduce distractions when possible",
        ...baseStrategies,
        "Try different mindfulness techniques to find what works",
        "Practice the STOP technique (Stop, Take a breath, Observe, Proceed)"
      ];
    } else if (percentage < 70) {
      return [
        "Continue building your mindfulness practice",
        "Incorporate mindfulness into challenging situations",
        ...baseStrategies,
        "Explore different mindfulness traditions or approaches",
        "Practice loving-kindness meditation"
      ];
    } else {
      return [
        "Maintain your excellent mindfulness practice",
        "Consider deepening your practice with retreats or intensive training",
        "Share mindfulness techniques with others who might benefit",
        ...baseStrategies,
        "Explore advanced mindfulness practices",
        "Consider teaching or mentoring others in mindfulness"
      ];
    }
  };

  const progress = ((currentQuestion + 1) / MINDFUL_QUESTIONS.length) * 100;
  const currentQuestionData = MINDFUL_QUESTIONS[currentQuestion];

  if (isComplete) {
    const score = calculateScore();
    const mindfulness = getMindfulnessLevel(score);
    const strategies = getMindfulnessStrategies(mindfulness.percentage);

    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl font-bold">Mindful Attention Assessment Complete</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="flex justify-center space-x-8">
              <div>
                <div className="text-2xl font-bold text-gray-600">{score}/{MINDFUL_QUESTIONS.length * 6}</div>
                <div className="text-sm text-gray-500">Total Score</div>
              </div>
              <div>
                <div className="text-4xl font-bold">{mindfulness.percentage}%</div>
                <div className="text-sm text-gray-500">Mindfulness Level</div>
              </div>
            </div>
            <div className={`text-xl font-semibold mt-4 ${mindfulness.color}`}>
              {mindfulness.level}
            </div>
            <p className="text-gray-600 mt-2">{mindfulness.description}</p>
          </div>

          <div className={`border rounded-lg p-4 ${mindfulness.bgColor}`}>
            <div className="flex items-start">
              <Brain className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-800">Your Mindfulness Profile</h3>
                <p className="text-gray-700 mt-2">{mindfulness.interpretation}</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start">
              <Info className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-blue-800">Understanding Your Results</h3>
                <div className="text-blue-700 mt-2 space-y-2 text-sm">
                  <p><strong>Mindfulness Levels:</strong></p>
                  <p>• 85-100%: High dispositional mindfulness</p>
                  <p>• 70-84%: Above average mindfulness</p>
                  <p>• 55-69%: Average mindfulness levels</p>
                  <p>• 40-54%: Below average mindfulness</p>
                  <p>• Below 40%: Low mindfulness</p>
                  <br />
                  <p><strong>About MAAS:</strong> The Mindful Attention Awareness Scale measures dispositional mindfulness - 
                  your general tendency to be attentive to and aware of present moment experiences in daily life.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold mb-3">Strategies to Enhance Mindfulness:</h3>
            <ul className="space-y-2 text-sm">
              {strategies.map((strategy, index) => (
                <li key={index} className="flex items-start">
                  <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  {strategy}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start">
              <Lightbulb className="h-5 w-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-green-800 mb-2">Benefits of Mindfulness:</h3>
                <p className="text-green-700 text-sm">
                  Regular mindfulness practice has been shown to reduce stress, improve emotional regulation, 
                  enhance focus and concentration, reduce anxiety and depression, and improve overall well-being. 
                  Even small improvements in mindfulness can have meaningful benefits.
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
            <CardTitle className="text-xl">Mindful Attention Awareness Scale (MAAS)</CardTitle>
            <p className="text-sm text-gray-600 mt-1">
              Question {currentQuestion + 1} of {MINDFUL_QUESTIONS.length}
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
            Please indicate how frequently or infrequently you currently have this experience:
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
            {currentQuestion === MINDFUL_QUESTIONS.length - 1 ? 'Complete' : 'Next'}
          </Button>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="flex items-start">
            <Brain className="h-5 w-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
            <div>
              <p className="text-purple-800 text-sm">
                <strong>About Mindfulness:</strong> This assessment measures your natural tendency to be mindful 
                in daily life. There are no right or wrong answers - simply reflect on your typical experiences 
                and respond honestly.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
