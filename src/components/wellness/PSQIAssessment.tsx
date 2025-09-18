
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info, Moon, Clock, Phone, MessageSquare } from "lucide-react";
import { Input } from "@/components/ui/input";

interface PSQIQuestion {
  id: number;
  text: string;
  type: "time" | "number" | "radio" | "multi";
  component: "quality" | "latency" | "duration" | "efficiency" | "disturbance" | "medication" | "dysfunction";
  options?: { value: string; label: string; points: number }[];
}

interface PSQIResult {
  globalScore: number;
  componentScores: {
    quality: number;
    latency: number;
    duration: number;
    efficiency: number;
    disturbance: number;
    medication: number;
    dysfunction: number;
  };
  severity: "good" | "poor" | "very-poor";
  description: string;
  recommendations: string[];
  riskLevel: "low" | "medium" | "high";
  clinicalInterpretation: string;
}

// Pittsburgh Sleep Quality Index questions (simplified for demonstration)
const psqiQuestions: PSQIQuestion[] = [
  { 
    id: 1, 
    text: "During the past month, how would you rate your sleep quality overall?", 
    type: "radio", 
    component: "quality",
    options: [
      { value: "0", label: "Very good", points: 0 },
      { value: "1", label: "Fairly good", points: 1 },
      { value: "2", label: "Fairly bad", points: 2 },
      { value: "3", label: "Very bad", points: 3 }
    ]
  },
  { 
    id: 2, 
    text: "During the past month, how long (in minutes) has it usually taken you to fall asleep each night?", 
    type: "number", 
    component: "latency"
  },
  { 
    id: 3, 
    text: "During the past month, how many hours of actual sleep did you get at night? (This may be different from the number of hours you spent in bed.)", 
    type: "number", 
    component: "duration"
  },
  { 
    id: 4, 
    text: "During the past month, how often have you had trouble sleeping because you wake up in the middle of the night or early morning?", 
    type: "radio", 
    component: "disturbance",
    options: [
      { value: "0", label: "Not during the past month", points: 0 },
      { value: "1", label: "Less than once a week", points: 1 },
      { value: "2", label: "Once or twice a week", points: 2 },
      { value: "3", label: "Three or more times a week", points: 3 }
    ]
  },
  { 
    id: 5, 
    text: "During the past month, how often have you had trouble sleeping because you cough or snore loudly?", 
    type: "radio", 
    component: "disturbance",
    options: [
      { value: "0", label: "Not during the past month", points: 0 },
      { value: "1", label: "Less than once a week", points: 1 },
      { value: "2", label: "Once or twice a week", points: 2 },
      { value: "3", label: "Three or more times a week", points: 3 }
    ]
  },
  { 
    id: 6, 
    text: "During the past month, how often have you taken medicine to help you sleep (prescribed or over-the-counter)?", 
    type: "radio", 
    component: "medication",
    options: [
      { value: "0", label: "Not during the past month", points: 0 },
      { value: "1", label: "Less than once a week", points: 1 },
      { value: "2", label: "Once or twice a week", points: 2 },
      { value: "3", label: "Three or more times a week", points: 3 }
    ]
  },
  { 
    id: 7, 
    text: "During the past month, how often have you had trouble staying awake while driving, eating meals, or engaging in social activity?", 
    type: "radio", 
    component: "dysfunction",
    options: [
      { value: "0", label: "Not during the past month", points: 0 },
      { value: "1", label: "Less than once a week", points: 1 },
      { value: "2", label: "Once or twice a week", points: 2 },
      { value: "3", label: "Three or more times a week", points: 3 }
    ]
  }
];

export default function PSQIAssessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<PSQIResult | null>(null);

  const handleAnswer = (questionId: number, value: any) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const nextQuestion = () => {
    if (currentQuestion < psqiQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      calculateResult();
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  // PSQI scoring algorithm based on Buysse et al. (1989)
  const calculateResult = () => {
    // Calculate component scores
    const componentScores = {
      quality: answers[1] || 0,
      latency: calculateLatencyScore(),
      duration: calculateDurationScore(),
      efficiency: 0, // Would be calculated from bedtime/wake time
      disturbance: Math.min(3, ((answers[4] || 0) + (answers[5] || 0))),
      medication: answers[6] || 0,
      dysfunction: answers[7] || 0
    };

    const globalScore = Object.values(componentScores).reduce((sum, score) => sum + score, 0);

    let severity: PSQIResult["severity"];
    let description: string;
    let clinicalInterpretation: string;
    let recommendations: string[];
    let riskLevel: PSQIResult["riskLevel"] = "low";

    // PSQI global score interpretation (Buysse et al., 1989)
    if (globalScore >= 0 && globalScore <= 5) {
      severity = "good";
      clinicalInterpretation = "Good sleep quality. Global PSQI score indicates generally healthy sleep patterns.";
      description = "Your sleep quality appears to be good. You're likely getting restorative sleep most nights.";
      recommendations = [
        "Continue maintaining good sleep hygiene practices",
        "Keep consistent sleep and wake times",
        "Maintain your current bedtime routine",
        "Continue avoiding caffeine and screens before bed",
        "Monitor for any changes in sleep patterns"
      ];
      riskLevel = "low";
    } else if (globalScore >= 6 && globalScore <= 10) {
      severity = "poor";
      clinicalInterpretation = "Poor sleep quality. Global PSQI score indicates sleep difficulties that may impact daily functioning.";
      description = "Your sleep quality is poor and may be affecting your daytime functioning and overall health.";
      recommendations = [
        "Implement consistent sleep hygiene practices",
        "Establish a regular bedtime routine",
        "Create a sleep-conducive environment (cool, dark, quiet)",
        "Limit caffeine, alcohol, and screen time before bed",
        "Consider speaking with a healthcare provider about sleep concerns",
        "Track sleep patterns to identify specific issues"
      ];
      riskLevel = "medium";
    } else if (globalScore >= 11 && globalScore <= 21) {
      severity = "very-poor";
      clinicalInterpretation = "Very poor sleep quality. Global PSQI score indicates significant sleep disturbance requiring attention.";
      description = "Your sleep quality is very poor and is likely significantly impacting your health, mood, and daily functioning.";
      recommendations = [
        "RECOMMENDED: Consult with a healthcare provider or sleep specialist",
        "Consider comprehensive sleep evaluation",
        "Implement evidence-based sleep hygiene interventions",
        "Address underlying factors contributing to poor sleep",
        "Consider cognitive behavioral therapy for insomnia (CBT-I)",
        "Rule out sleep disorders such as sleep apnea",
        "Monitor for depression, anxiety, or other mental health concerns"
      ];
      riskLevel = "high";
    }

    setResult({
      globalScore,
      componentScores,
      severity,
      description,
      clinicalInterpretation,
      recommendations,
      riskLevel
    });
    setIsComplete(true);
  };

  const calculateLatencyScore = () => {
    const minutes = answers[2] || 0;
    if (minutes <= 15) return 0;
    if (minutes <= 30) return 1;
    if (minutes <= 60) return 2;
    return 3;
  };

  const calculateDurationScore = () => {
    const hours = answers[3] || 0;
    if (hours >= 7) return 0;
    if (hours >= 6) return 1;
    if (hours >= 5) return 2;
    return 3;
  };

  const resetAssessment = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setIsComplete(false);
    setResult(null);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "good": return "text-green-700 bg-green-50 border-green-300";
      case "poor": return "text-orange-700 bg-orange-50 border-orange-300";
      case "very-poor": return "text-red-700 bg-red-50 border-red-300";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "good": return <CheckCircle className="w-5 h-5" />;
      case "poor": return <AlertTriangle className="w-5 h-5" />;
      case "very-poor": return <AlertTriangle className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  if (isComplete && result) {
    return (
      <Card className="w-full max-w-3xl mx-auto">
        <CardHeader className="bg-sage-50 border-b">
          <CardTitle className="text-center flex items-center justify-center gap-2 text-sage-800">
            <Moon className="w-6 h-6" />
            PSQI Assessment Results
          </CardTitle>
          <p className="text-center text-sm text-sage-600">
            Pittsburgh Sleep Quality Index - Based on sleep patterns over the past month
          </p>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {/* Score Display */}
          <div className="text-center">
            <div className="text-5xl font-bold text-sage-700 mb-2">{result.globalScore}<span className="text-2xl text-sage-500">/21</span></div>
            <Badge className={`${getSeverityColor(result.severity)} border-2 px-4 py-2 text-base font-semibold`}>
              <div className="flex items-center gap-2">
                {getSeverityIcon(result.severity)}
                <span className="capitalize">{result.severity.replace("-", " ")} Sleep Quality</span>
              </div>
            </Badge>
          </div>

          {/* Component Breakdown */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Sleep Component Scores</h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex justify-between">
                <span>Sleep Quality:</span>
                <span className="font-semibold">{result.componentScores.quality}/3</span>
              </div>
              <div className="flex justify-between">
                <span>Sleep Latency:</span>
                <span className="font-semibold">{result.componentScores.latency}/3</span>
              </div>
              <div className="flex justify-between">
                <span>Sleep Duration:</span>
                <span className="font-semibold">{result.componentScores.duration}/3</span>
              </div>
              <div className="flex justify-between">
                <span>Sleep Disturbance:</span>
                <span className="font-semibold">{result.componentScores.disturbance}/3</span>
              </div>
              <div className="flex justify-between">
                <span>Sleep Medication:</span>
                <span className="font-semibold">{result.componentScores.medication}/3</span>
              </div>
              <div className="flex justify-between">
                <span>Daytime Dysfunction:</span>
                <span className="font-semibold">{result.componentScores.dysfunction}/3</span>
              </div>
            </div>
          </div>

          {/* Clinical Interpretation */}
          <div className="bg-blue-50 border border-blue-200 p-5 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
              <Info className="w-5 h-5" />
              Clinical Interpretation
            </h3>
            <p className="text-blue-800 font-medium mb-2">{result.clinicalInterpretation}</p>
            <p className="text-blue-700">{result.description}</p>
          </div>

          {/* Poor Sleep Alert */}
          {result.severity === "very-poor" && (
            <div className="bg-yellow-50 border-2 border-yellow-400 p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3 text-yellow-800 font-bold mb-4">
                <AlertTriangle className="w-7 h-7" />
                <span className="text-lg">SLEEP EVALUATION RECOMMENDED</span>
              </div>
              <p className="text-yellow-800 font-semibold mb-4 text-base">
                Your sleep quality is very poor and may be significantly impacting your health and daily functioning. Professional evaluation is recommended.
              </p>
            </div>
          )}

          {/* Recommendations */}
          <div className="bg-white border border-gray-200 p-5 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-4">Recommended Next Steps:</h3>
            <ul className="space-y-3">
              {result.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                    rec.includes("RECOMMENDED") ? "bg-yellow-600" : "bg-sage-600"
                  }`}></div>
                  <span className={`${
                    rec.includes("RECOMMENDED") ? "text-yellow-800 font-semibold" : "text-gray-700"
                  } leading-relaxed`}>
                    {rec}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sleep Hygiene Tips */}
          <div className="bg-green-50 border border-green-300 p-5 rounded-lg">
            <div className="flex items-center gap-3 text-green-800 font-semibold mb-3">
              <Moon className="w-5 h-5" />
              <span>Sleep Hygiene Tips</span>
            </div>
            <div className="grid md:grid-cols-2 gap-3 text-green-800 text-sm">
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Consistent Schedule</div>
                <div className="text-xs">Same bedtime and wake time daily</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Optimal Environment</div>
                <div className="text-xs">Cool, dark, and quiet room</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Limit Stimulants</div>
                <div className="text-xs">No caffeine 6 hours before bed</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Screen Time</div>
                <div className="text-xs">Avoid screens 1 hour before bed</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
            <Button onClick={resetAssessment} variant="outline" className="flex-1 py-3">
              Take Assessment Again
            </Button>
            <Button className="flex-1 py-3 bg-sage-600 hover:bg-sage-700 text-white">
              Find Sleep Resources
            </Button>
            <Button variant="outline" className="flex-1 py-3 border-sage-300 text-sage-700 hover:bg-sage-50">
              Contact Specialist
            </Button>
          </div>

          {/* Clinical Disclaimer */}
          <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
            <p className="font-semibold mb-1">Clinical Validation & Disclaimer:</p>
            <p className="mb-2">
              The PSQI is a validated sleep quality assessment developed by Buysse et al. (1989). 
              Validation study: <em>Psychiatry Research</em>, 28(2), 193-213.
            </p>
            <p>
              <strong>Important:</strong> This assessment is for informational purposes only and does not constitute a medical diagnosis. 
              Results should be discussed with a healthcare provider. If you have concerns about sleep disorders, please seek professional evaluation.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Assessment Questions Interface
  const progress = ((currentQuestion + 1) / psqiQuestions.length) * 100;
  const currentQ = psqiQuestions[currentQuestion];
  const hasAnswered = answers[currentQ.id] !== undefined;
  const isLastQuestion = currentQuestion === psqiQuestions.length - 1;

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader className="bg-sage-50 border-b">
        <CardTitle className="flex items-center gap-2 text-sage-800">
          <Moon className="w-6 h-6" />
          Pittsburgh Sleep Quality Index
        </CardTitle>
        <div className="space-y-3 pt-2">
          <div className="flex justify-between text-sm text-sage-700 font-medium">
            <span>Question {currentQuestion + 1} of {psqiQuestions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-3 bg-sage-100" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6 p-6">
        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 p-5 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">Sleep Assessment Instructions</h4>
          <p className="text-blue-800">
            The following questions relate to your usual sleep habits <strong>during the past month only.</strong>
          </p>
          <p className="text-sm text-blue-700 mt-2">
            Answer as accurately as possible about your typical sleep patterns.
          </p>
        </div>

        {/* Current Question */}
        <div className="bg-white border border-gray-200 p-6 rounded-lg">
          <div className="flex items-start gap-3 mb-6">
            <Badge variant="outline" className="text-xs font-semibold border-sage-300 text-sage-700 px-2 py-1 mt-1">
              {currentQ.component.toUpperCase()}
            </Badge>
            <h3 className="text-xl font-semibold text-gray-900 leading-relaxed flex-1">{currentQ.text}</h3>
          </div>
          
          {currentQ.type === "radio" && currentQ.options && (
            <RadioGroup
              value={answers[currentQ.id]?.toString() || ""}
              onValueChange={(value) => handleAnswer(currentQ.id, parseInt(value))}
              className="space-y-3"
            >
              {currentQ.options.map((option) => (
                <div key={option.value} className="flex items-center space-x-4 p-4 rounded-lg hover:bg-sage-50 border-2 border-transparent hover:border-sage-200 transition-all duration-200">
                  <RadioGroupItem 
                    value={option.points.toString()} 
                    id={`q${currentQ.id}-${option.value}`} 
                    className="text-sage-600"
                  />
                  <Label htmlFor={`q${currentQ.id}-${option.value}`} className="flex-1 cursor-pointer">
                    <div className="flex justify-between items-center">
                      <span className="text-base font-medium">{option.label}</span>
                      <Badge variant="outline" className="text-xs font-semibold border-sage-300 text-sage-700">
                        {option.points} {option.points === 1 ? "point" : "points"}
                      </Badge>
                    </div>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          )}

          {currentQ.type === "number" && (
            <div className="space-y-3">
              <Input
                type="number"
                placeholder={currentQ.id === 2 ? "Enter minutes (e.g., 30)" : currentQ.id === 3 ? "Enter hours (e.g., 7.5)" : "Enter number"}
                value={answers[currentQ.id] || ""}
                onChange={(e) => handleAnswer(currentQ.id, parseFloat(e.target.value) || 0)}
                className="text-lg p-4 text-center"
                min="0"
                step={currentQ.id === 3 ? "0.5" : "1"}
              />
              <div className="text-sm text-gray-600 text-center">
                {currentQ.id === 2 && "Enter the number of minutes it typically takes you to fall asleep"}
                {currentQ.id === 3 && "Enter your actual sleep hours (e.g., 7, 7.5, 8)"}
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-6 border-t border-gray-200">
          <Button
            onClick={previousQuestion}
            disabled={currentQuestion === 0}
            variant="outline"
            className="px-6 py-3 border-sage-300 text-sage-700 hover:bg-sage-50"
          >
            ← Previous
          </Button>
          
          <Button
            onClick={nextQuestion}
            disabled={!hasAnswered}
            className="px-8 py-3 bg-sage-600 hover:bg-sage-700 text-white font-semibold"
          >
            {isLastQuestion ? "Calculate Results →" : "Next →"}
          </Button>
        </div>

        {/* Clinical Information */}
        <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
          <p className="font-semibold mb-1">About PSQI:</p>
          <p>
            The Pittsburgh Sleep Quality Index is a validated self-report questionnaire that assesses sleep quality 
            and disturbances over a 1-month time interval. It measures seven components of sleep.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
