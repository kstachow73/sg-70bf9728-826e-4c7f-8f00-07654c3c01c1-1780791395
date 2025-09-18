
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Info, ArrowRight, Target } from "lucide-react";
import { Input } from "@/components/ui/input";

interface StagesResult {
  stage: "precontemplation" | "contemplation" | "preparation" | "action" | "maintenance";
  description: string;
  characteristics: string[];
  strategies: string[];
  nextSteps: string[];
  stageColor: string;
}

const stageQuestions = [
  {
    id: 1,
    text: "Are you currently engaging in the behavior change you want to make?",
    options: [
      { value: "no-not-planning", label: "No, and I don't plan to start in the next 6 months", stage: "precontemplation" },
      { value: "no-but-considering", label: "No, but I'm considering it in the next 6 months", stage: "contemplation" },
      { value: "no-but-planning", label: "No, but I'm planning to start in the next month", stage: "preparation" },
      { value: "yes-recent", label: "Yes, I started within the last 6 months", stage: "action" },
      { value: "yes-established", label: "Yes, I've been doing it for more than 6 months", stage: "maintenance" }
    ]
  }
];

const followUpQuestions = {
  contemplation: {
    text: "How often do you think about making this change?",
    options: [
      { value: "rarely", label: "Rarely think about it", stage: "precontemplation" },
      { value: "sometimes", label: "Think about it sometimes", stage: "contemplation" },
      { value: "often", label: "Think about it often", stage: "contemplation" }
    ]
  },
  preparation: {
    text: "Have you taken any small steps toward this change?",
    options: [
      { value: "no-steps", label: "No concrete steps yet", stage: "contemplation" },
      { value: "small-steps", label: "Yes, I've taken some small steps", stage: "preparation" },
      { value: "detailed-plan", label: "Yes, I have a detailed plan to start", stage: "preparation" }
    ]
  }
};

export default function StagesOfChangeAssessment() {
  const [behaviorChange, setBehaviorChange] = useState("");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<StagesResult | null>(null);
  const [showBehaviorInput, setShowBehaviorInput] = useState(true);

  const handleBehaviorSubmit = () => {
    if (behaviorChange.trim()) {
      setShowBehaviorInput(false);
    }
  };

  const handleAnswer = (questionId: number, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const nextQuestion = () => {
    const currentAnswer = answers[currentQuestion + 1];
    const selectedOption = stageQuestions[currentQuestion].options.find(opt => opt.value === currentAnswer);
    
    // Check if we need follow-up questions
    if (selectedOption?.stage === "contemplation" && currentQuestion === 0) {
      // Add contemplation follow-up
      setCurrentQuestion(prev => prev + 1);
    } else if (selectedOption?.stage === "preparation" && currentQuestion === 0) {
      // Add preparation follow-up
      setCurrentQuestion(prev => prev + 1);
    } else {
      calculateResult();
    }
  };

  const calculateResult = () => {
    const primaryAnswer = answers[1];
    const primaryStage = stageQuestions[0].options.find(opt => opt.value === primaryAnswer)?.stage;
    
    let finalStage = primaryStage;
    
    // Adjust based on follow-up answers if any
    if (answers[2]) {
      const followUpStage = Object.values(followUpQuestions).find(q => 
        q.options.some(opt => opt.value === answers[2])
      )?.options.find(opt => opt.value === answers[2])?.stage;
      
      if (followUpStage) {
        finalStage = followUpStage;
      }
    }

    let description: string;
    let characteristics: string[];
    let strategies: string[];
    let nextSteps: string[];
    let stageColor: string;

    switch (finalStage) {
      case "precontemplation":
        description = "You're not yet considering making this change. You may not be fully aware of the need for change or may be resistant to it.";
        characteristics = [
          "May not see the behavior as a problem",
          "Might feel that others are pressuring you to change",
          "Could be demoralized by previous failed attempts",
          "May lack awareness of the consequences"
        ];
        strategies = [
          "Increase awareness of the need for change",
          "Explore the pros and cons of your current behavior",
          "Reflect on how the behavior affects your life and others",
          "Consider the long-term consequences of not changing"
        ];
        nextSteps = [
          "Take time to honestly assess your current situation",
          "Talk to trusted friends or family about their observations",
          "Consider seeking information about your behavior",
          "Reflect on your values and how this behavior aligns with them"
        ];
        stageColor = "text-red-700 bg-red-50 border-red-300";
        break;

      case "contemplation":
        description = "You're thinking about making a change but haven't committed to taking action yet. You're weighing the pros and cons.";
        characteristics = [
          "Aware that a problem exists",
          "Thinking seriously about change",
          "Still weighing costs and benefits",
          "May feel ambivalent about change"
        ];
        strategies = [
          "Tip the balance toward change by focusing on benefits",
          "Address barriers and concerns about changing",
          "Visualize yourself successfully making the change",
          "Seek support from others who have made similar changes"
        ];
        nextSteps = [
          "Set a specific date to begin planning for change",
          "Identify specific benefits of changing",
          "Address your main concerns about making the change",
          "Start gathering resources and information for change"
        ];
        stageColor = "text-orange-700 bg-orange-50 border-orange-300";
        break;

      case "preparation":
        description = "You're ready to make a change and are making plans to do so within the next month. You may have already taken some small steps.";
        characteristics = [
          "Committed to taking action soon",
          "May have already made small changes",
          "Developing a plan of action",
          "Building confidence and motivation"
        ];
        strategies = [
          "Create a specific, detailed action plan",
          "Identify potential obstacles and plan how to overcome them",
          "Set up your environment to support the change",
          "Tell others about your plans for accountability"
        ];
        nextSteps = [
          "Set a specific start date within the next 2 weeks",
          "Remove barriers and add supports to your environment",
          "Practice the new behavior in small ways",
          "Identify your support network and ask for help"
        ];
        stageColor = "text-yellow-700 bg-yellow-50 border-yellow-300";
        break;

      case "action":
        description = "You've recently started making the change (within the last 6 months) and are actively working to maintain the new behavior.";
        characteristics = [
          "Recently modified behavior",
          "Actively working to maintain change",
          "May still be learning new skills",
          "Requires significant time and energy commitment"
        ];
        strategies = [
          "Use substitution techniques to replace old behaviors",
          "Restructure your environment to support new behavior",
          "Reward yourself for progress and milestones",
          "Seek ongoing support and encouragement"
        ];
        nextSteps = [
          "Continue implementing your change plan consistently",
          "Track your progress and celebrate small victories",
          "Adjust your plan if you encounter obstacles",
          "Build new routines that support your change"
        ];
        stageColor = "text-blue-700 bg-blue-50 border-blue-300";
        break;

      case "maintenance":
        description = "You've successfully maintained the new behavior for more than 6 months and are working to prevent relapse.";
        characteristics = [
          "New behavior has become more routine",
          "Confidence in ability to continue",
          "Working to prevent relapse",
          "Less time and energy required than action stage"
        ];
        strategies = [
          "Continue monitoring and reinforcing the new behavior",
          "Plan for high-risk situations that might trigger relapse",
          "Maintain motivation by remembering benefits of change",
          "Help others who are trying to make similar changes"
        ];
        nextSteps = [
          "Develop long-term strategies for maintaining change",
          "Create plans for handling lapses or setbacks",
          "Continue to monitor your progress regularly",
          "Consider helping others make similar changes"
        ];
        stageColor = "text-green-700 bg-green-50 border-green-300";
        break;

      default:
        finalStage = "contemplation";
        description = "You're in the contemplation stage.";
        characteristics = ["Thinking about change"];
        strategies = ["Consider your options"];
        nextSteps = ["Plan your next move"];
        stageColor = "text-gray-700 bg-gray-50 border-gray-300";
    }

    setResult({
      stage: finalStage as StagesResult["stage"],
      description,
      characteristics,
      strategies,
      nextSteps,
      stageColor
    });
    setIsComplete(true);
  };

  const resetAssessment = () => {
    setBehaviorChange("");
    setCurrentQuestion(0);
    setAnswers({});
    setIsComplete(false);
    setResult(null);
    setShowBehaviorInput(true);
  };

  if (isComplete && result) {
    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="bg-sage-50 border-b">
          <CardTitle className="text-center flex items-center justify-center gap-2 text-sage-800">
            <Target className="w-6 h-6" />
            Stages of Change Assessment Results
          </CardTitle>
          <p className="text-center text-sm text-sage-600">
            Your readiness for change: {behaviorChange}
          </p>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {/* Stage Display */}
          <div className="text-center">
            <Badge className={`${result.stageColor} border-2 px-6 py-3 text-xl font-bold mb-4`}>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6" />
                <span className="capitalize">{result.stage.replace(/([A-Z])/g, ' $1').trim()}</span>
              </div>
            </Badge>
            <p className="text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">
              {result.description}
            </p>
          </div>

          {/* Stage Progression Visual */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-4 text-center">Stages of Change Model</h4>
            <div className="flex flex-wrap justify-center items-center gap-2 text-sm">
              {["precontemplation", "contemplation", "preparation", "action", "maintenance"].map((stage, index) => (
                <div key={stage} className="flex items-center">
                  <div className={`px-3 py-2 rounded-full font-semibold ${
                    stage === result.stage ? result.stageColor : "text-gray-500 bg-gray-200"
                  }`}>
                    {stage.charAt(0).toUpperCase() + stage.slice(1)}
                  </div>
                  {index < 4 && <ArrowRight className="w-4 h-4 mx-2 text-gray-400" />}
                </div>
              ))}
            </div>
          </div>

          {/* Characteristics */}
          <div className="bg-blue-50 border border-blue-200 p-5 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
              <Info className="w-5 h-5" />
              Characteristics of Your Current Stage
            </h3>
            <ul className="space-y-2">
              {result.characteristics.map((char, index) => (
                <li key={index} className="flex items-start gap-3 text-blue-800">
                  <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 flex-shrink-0"></div>
                  <span>{char}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Strategies */}
          <div className="bg-green-50 border border-green-200 p-5 rounded-lg">
            <h3 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
              <Target className="w-5 h-5" />
              Strategies for Your Stage
            </h3>
            <ul className="space-y-2">
              {result.strategies.map((strategy, index) => (
                <li key={index} className="flex items-start gap-3 text-green-800">
                  <div className="w-2 h-2 rounded-full bg-green-600 mt-2 flex-shrink-0"></div>
                  <span>{strategy}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Next Steps */}
          <div className="bg-white border border-gray-200 p-5 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-3">Recommended Next Steps:</h3>
            <ul className="space-y-2">
              {result.nextSteps.map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-sage-600 mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
            <Button onClick={resetAssessment} variant="outline" className="flex-1 py-3">
              Assess Different Behavior
            </Button>
            <Button className="flex-1 py-3 bg-sage-600 hover:bg-sage-700 text-white">
              Find Change Resources
            </Button>
            <Button variant="outline" className="flex-1 py-3 border-sage-300 text-sage-700 hover:bg-sage-50">
              Contact Support
            </Button>
          </div>

          {/* Clinical Disclaimer */}
          <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
            <p className="font-semibold mb-1">About Stages of Change Model:</p>
            <p className="mb-2">
              The Transtheoretical Model of behavior change was developed by Prochaska & DiClemente (1983). 
              Original study: <em>Psychotherapy: Theory, Research & Practice</em>, 19(3), 276-288.
            </p>
            <p>
              <strong>Important:</strong> This assessment helps identify your readiness for change and is not a substitute for professional counseling or therapy. 
              Consider working with a qualified professional for support with significant behavior changes.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Behavior Input Interface
  if (showBehaviorInput) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="bg-sage-50 border-b">
          <CardTitle className="flex items-center gap-2 text-sage-800">
            <Target className="w-6 h-6" />
            Stages of Change Assessment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          <div className="bg-blue-50 border border-blue-200 p-5 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">Assessment Instructions</h4>
            <p className="text-blue-800">
              This assessment will help you understand your readiness to make a specific behavior change.
            </p>
            <p className="text-sm text-blue-700 mt-2">
              First, please specify the behavior change you want to assess.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              What behavior change are you considering? *
            </label>
            <Input
              value={behaviorChange}
              onChange={(e) => setBehaviorChange(e.target.value)}
              placeholder="e.g., quit smoking, exercise regularly, eat healthier, reduce drinking..."
              className="text-lg p-4"
            />
            <p className="text-sm text-gray-600 mt-2">
              Be specific about the change you want to make or have been thinking about.
            </p>
          </div>

          <Button
            onClick={handleBehaviorSubmit}
            disabled={!behaviorChange.trim()}
            className="w-full py-3 bg-sage-600 hover:bg-sage-700 text-white font-semibold"
          >
            Begin Assessment →
          </Button>

          <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
            <p className="font-semibold mb-1">Examples of behavior changes:</p>
            <p>
              Quitting smoking, starting exercise routine, eating healthier, reducing alcohol consumption, 
              improving sleep habits, managing stress better, organizing finances, improving relationships, etc.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Assessment Questions Interface
  const totalQuestions = 2; // Simplified for this interface
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;
  const currentQ = stageQuestions[0]; // Use main question for now
  const hasAnswered = answers[currentQuestion + 1] !== undefined;

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader className="bg-sage-50 border-b">
        <CardTitle className="flex items-center gap-2 text-sage-800">
          <Target className="w-6 h-6" />
          Stages of Change: {behaviorChange}
        </CardTitle>
        <div className="space-y-3 pt-2">
          <div className="flex justify-between text-sm text-sage-700 font-medium">
            <span>Question {currentQuestion + 1} of {totalQuestions}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-3 bg-sage-100" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6 p-6">
        <div className="bg-white border border-gray-200 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-6 text-gray-900 leading-relaxed">
            {currentQ.text}
          </h3>
          
          <RadioGroup
            value={answers[currentQuestion + 1] || ""}
            onValueChange={(value) => handleAnswer(currentQuestion + 1, value)}
            className="space-y-3"
          >
            {currentQ.options.map((option) => (
              <div key={option.value} className="flex items-center space-x-4 p-4 rounded-lg hover:bg-sage-50 border-2 border-transparent hover:border-sage-200 transition-all duration-200">
                <RadioGroupItem 
                  value={option.value} 
                  id={`q${currentQuestion}-${option.value}`} 
                  className="text-sage-600"
                />
                <Label htmlFor={`q${currentQuestion}-${option.value}`} className="flex-1 cursor-pointer">
                  <span className="text-base font-medium">{option.label}</span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <div className="flex justify-center pt-6">
          <Button
            onClick={nextQuestion}
            disabled={!hasAnswered}
            className="px-8 py-3 bg-sage-600 hover:bg-sage-700 text-white font-semibold"
          >
            Get Results →
          </Button>
        </div>

        <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
          <p className="font-semibold mb-1">About Stages of Change:</p>
          <p>
            The Stages of Change model helps identify where you are in the process of making a behavior change, 
            so you can use strategies that are most effective for your current stage.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
