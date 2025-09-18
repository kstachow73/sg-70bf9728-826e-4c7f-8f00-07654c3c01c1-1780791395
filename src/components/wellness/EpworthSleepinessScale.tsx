
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info, Moon, Clock, Phone, MessageSquare } from "lucide-react";

interface EpworthQuestion {
  id: number;
  text: string;
  situation: string;
}

interface EpworthResult {
  score: number;
  severity: "normal" | "mild" | "moderate" | "severe";
  description: string;
  recommendations: string[];
  riskLevel: "low" | "medium" | "high";
  clinicalInterpretation: string;
}

// Official Epworth Sleepiness Scale situations
const epworthQuestions: EpworthQuestion[] = [
  { id: 1, text: "How likely are you to doze off or fall asleep in the following situation", situation: "Sitting and reading" },
  { id: 2, text: "How likely are you to doze off or fall asleep in the following situation", situation: "Watching TV" },
  { id: 3, text: "How likely are you to doze off or fall asleep in the following situation", situation: "Sitting, inactive in a public place (e.g. a theater or a meeting)" },
  { id: 4, text: "How likely are you to doze off or fall asleep in the following situation", situation: "As a passenger in a car for an hour without a break" },
  { id: 5, text: "How likely are you to doze off or fall asleep in the following situation", situation: "Lying down to rest in the afternoon when circumstances permit" },
  { id: 6, text: "How likely are you to doze off or fall asleep in the following situation", situation: "Sitting and talking to someone" },
  { id: 7, text: "How likely are you to doze off or fall asleep in the following situation", situation: "Sitting quietly after a lunch without alcohol" },
  { id: 8, text: "How likely are you to doze off or fall asleep in the following situation", situation: "In a car, while stopped for a few minutes in the traffic" }
];

// Epworth response options with validated scoring
const scoreOptions = [
  { value: "0", label: "Would never doze", points: 0 },
  { value: "1", label: "Slight chance of dozing", points: 1 },
  { value: "2", label: "Moderate chance of dozing", points: 2 },
  { value: "3", label: "High chance of dozing", points: 3 }
];

export default function EpworthSleepinessScale() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<EpworthResult | null>(null);

  const handleAnswer = (questionId: number, points: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: points }));
  };

  const nextQuestion = () => {
    if (currentQuestion < epworthQuestions.length - 1) {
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

  // Epworth Sleepiness Scale scoring algorithm based on Johns (1991)
  const calculateResult = () => {
    const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0);

    let severity: EpworthResult["severity"];
    let description: string;
    let clinicalInterpretation: string;
    let recommendations: string[];
    let riskLevel: EpworthResult["riskLevel"] = "low";

    // Official Epworth scoring ranges (Johns, 1991)
    if (totalScore >= 0 && totalScore <= 7) {
      severity = "normal";
      clinicalInterpretation = "Normal daytime sleepiness. Score suggests typical alertness levels during the day.";
      description = "Your daytime sleepiness is within the normal range. You maintain good alertness during typical daily activities.";
      recommendations = [
        "Continue maintaining good sleep hygiene practices",
        "Keep consistent sleep schedules",
        "Maintain 7-9 hours of sleep per night",
        "Continue healthy daytime habits",
        "Monitor for any changes in sleepiness patterns"
      ];
      riskLevel = "low";
    } else if (totalScore >= 8 && totalScore <= 9) {
      severity = "mild";
      clinicalInterpretation = "Mild excessive daytime sleepiness. Score suggests some increased sleepiness that may warrant attention.";
      description = "You have mild excessive daytime sleepiness. This may occasionally interfere with daily activities.";
      recommendations = [
        "Evaluate and improve sleep hygiene practices",
        "Ensure adequate nighttime sleep duration (7-9 hours)",
        "Maintain consistent sleep and wake times",
        "Limit daytime napping to 20-30 minutes before 3 PM",
        "Consider lifestyle factors affecting sleep quality",
        "Monitor sleepiness patterns over time"
      ];
      riskLevel = "low";
    } else if (totalScore >= 10 && totalScore <= 15) {
      severity = "moderate";
      clinicalInterpretation = "Moderate excessive daytime sleepiness. Score indicates significant sleepiness requiring evaluation.";
      description = "You have moderate excessive daytime sleepiness that may impact your daily functioning and quality of life.";
      recommendations = [
        "Consider evaluation by a healthcare provider or sleep specialist",
        "Assess for underlying sleep disorders (sleep apnea, narcolepsy)",
        "Review medications that may cause drowsiness",
        "Implement comprehensive sleep hygiene measures",
        "Consider sleep study evaluation if recommended",
        "Address lifestyle factors contributing to poor sleep"
      ];
      riskLevel = "medium";
    } else if (totalScore >= 16 && totalScore <= 24) {
      severity = "severe";
      clinicalInterpretation = "Severe excessive daytime sleepiness. Score indicates significant sleep disorder requiring immediate evaluation.";
      description = "You have severe excessive daytime sleepiness that is likely significantly impacting your safety and daily functioning.";
      recommendations = [
        "RECOMMENDED: Immediate evaluation by a sleep specialist",
        "Consider urgent sleep study and comprehensive sleep evaluation",
        "Avoid driving or operating machinery if feeling drowsy",
        "Rule out serious sleep disorders (sleep apnea, narcolepsy, idiopathic hypersomnia)",
        "Comprehensive medical evaluation for underlying causes",
        "Consider immediate safety precautions until diagnosed and treated"
      ];
      riskLevel = "high";
    }

    setResult({
      score: totalScore,
      severity,
      description,
      clinicalInterpretation,
      recommendations,
      riskLevel
    });
    setIsComplete(true);
  };

  const resetAssessment = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setIsComplete(false);
    setResult(null);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "normal": return "text-green-700 bg-green-50 border-green-300";
      case "mild": return "text-yellow-700 bg-yellow-50 border-yellow-300";
      case "moderate": return "text-orange-700 bg-orange-50 border-orange-300";
      case "severe": return "text-red-700 bg-red-50 border-red-300";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "normal": return <CheckCircle className="w-5 h-5" />;
      case "mild": return <Info className="w-5 h-5" />;
      case "moderate": return <AlertTriangle className="w-5 h-5" />;
      case "severe": return <AlertTriangle className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  if (isComplete && result) {
    return (
      <Card className="w-full max-w-3xl mx-auto">
        <CardHeader className="bg-sage-50 border-b">
          <CardTitle className="text-center flex items-center justify-center gap-2 text-sage-800">
            <Clock className="w-6 h-6" />
            Epworth Sleepiness Scale Results
          </CardTitle>
          <p className="text-center text-sm text-sage-600">
            Daytime Sleepiness Assessment - Based on typical behavior patterns
          </p>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {/* Score Display */}
          <div className="text-center">
            <div className="text-5xl font-bold text-sage-700 mb-2">{result.score}<span className="text-2xl text-sage-500">/24</span></div>
            <Badge className={`${getSeverityColor(result.severity)} border-2 px-4 py-2 text-base font-semibold`}>
              <div className="flex items-center gap-2">
                {getSeverityIcon(result.severity)}
                <span className="capitalize">{result.severity} Sleepiness</span>
              </div>
            </Badge>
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

          {/* Severe Sleepiness Alert */}
          {result.severity === "severe" && (
            <div className="bg-yellow-50 border-2 border-yellow-400 p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3 text-yellow-800 font-bold mb-4">
                <AlertTriangle className="w-7 h-7" />
                <span className="text-lg">SLEEP EVALUATION URGENTLY NEEDED</span>
              </div>
              <p className="text-yellow-800 font-semibold mb-4 text-base">
                Your excessive daytime sleepiness is severe and may indicate a serious sleep disorder. Immediate professional evaluation is recommended for your safety.
              </p>
            </div>
          )}

          {/* Safety Warning */}
          {result.riskLevel === "high" && (
            <div className="bg-red-50 border-2 border-red-400 p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3 text-red-800 font-bold mb-4">
                <AlertTriangle className="w-7 h-7" />
                <span className="text-lg">SAFETY WARNING</span>
              </div>
              <p className="text-red-800 font-semibold mb-4 text-base">
                <strong>Driving Safety:</strong> Excessive daytime sleepiness can impair driving ability similar to alcohol intoxication. 
                Consider avoiding driving until you receive proper evaluation and treatment.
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
                    rec.includes("RECOMMENDED") ? "bg-red-600" : "bg-sage-600"
                  }`}></div>
                  <span className={`${
                    rec.includes("RECOMMENDED") ? "text-red-800 font-semibold" : "text-gray-700"
                  } leading-relaxed`}>
                    {rec}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sleep Disorder Information */}
          {result.riskLevel === "medium" || result.riskLevel === "high" ? (
            <div className="bg-orange-50 border border-orange-300 p-5 rounded-lg">
              <h3 className="font-semibold text-orange-900 mb-2 flex items-center gap-2">
                <Info className="w-5 h-5" />
                Common Sleep Disorders to Consider
              </h3>
              <div className="grid md:grid-cols-2 gap-3 text-orange-800 text-sm">
                <div className="bg-white p-2 rounded">
                  <div className="font-semibold">Sleep Apnea</div>
                  <div className="text-xs">Breathing interruptions during sleep</div>
                </div>
                <div className="bg-white p-2 rounded">
                  <div className="font-semibold">Narcolepsy</div>
                  <div className="text-xs">Sudden sleep attacks during day</div>
                </div>
                <div className="bg-white p-2 rounded">
                  <div className="font-semibold">Restless Leg Syndrome</div>
                  <div className="text-xs">Uncomfortable leg sensations</div>
                </div>
                <div className="bg-white p-2 rounded">
                  <div className="font-semibold">Insufficient Sleep</div>
                  <div className="text-xs">Not getting enough nighttime sleep</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-green-50 border border-green-300 p-5 rounded-lg">
              <div className="flex items-center gap-3 text-green-800 font-semibold mb-3">
                <Moon className="w-5 h-5" />
                <span>Maintain Healthy Sleep Habits</span>
              </div>
              <div className="grid md:grid-cols-2 gap-3 text-green-800 text-sm">
                <div className="bg-white p-2 rounded">
                  <div className="font-semibold">Regular Schedule</div>
                  <div className="text-xs">Same bedtime and wake time daily</div>
                </div>
                <div className="bg-white p-2 rounded">
                  <div className="font-semibold">Adequate Duration</div>
                  <div className="text-xs">7-9 hours of sleep per night</div>
                </div>
                <div className="bg-white p-2 rounded">
                  <div className="font-semibold">Sleep Environment</div>
                  <div className="text-xs">Cool, dark, and comfortable</div>
                </div>
                <div className="bg-white p-2 rounded">
                  <div className="font-semibold">Limit Stimulants</div>
                  <div className="text-xs">Avoid caffeine late in day</div>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
            <Button onClick={resetAssessment} variant="outline" className="flex-1 py-3">
              Take Assessment Again
            </Button>
            <Button className="flex-1 py-3 bg-sage-600 hover:bg-sage-700 text-white">
              Find Sleep Resources
            </Button>
            <Button variant="outline" className="flex-1 py-3 border-sage-300 text-sage-700 hover:bg-sage-50">
              Contact Sleep Specialist
            </Button>
          </div>

          {/* Clinical Disclaimer */}
          <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
            <p className="font-semibold mb-1">Clinical Validation & Disclaimer:</p>
            <p className="mb-2">
              The Epworth Sleepiness Scale is a validated daytime sleepiness assessment developed by Johns (1991). 
              Validation study: <em>Sleep</em>, 14(6), 540-545.
            </p>
            <p>
              <strong>Important:</strong> This assessment is for informational purposes only and does not constitute a medical diagnosis. 
              Results should be discussed with a healthcare provider. If you experience severe sleepiness while driving or operating machinery, seek immediate evaluation.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Assessment Questions Interface
  const progress = ((currentQuestion + 1) / epworthQuestions.length) * 100;
  const currentQ = epworthQuestions[currentQuestion];
  const hasAnswered = answers[currentQ.id] !== undefined;
  const isLastQuestion = currentQuestion === epworthQuestions.length - 1;

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader className="bg-sage-50 border-b">
        <CardTitle className="flex items-center gap-2 text-sage-800">
          <Clock className="w-6 h-6" />
          Epworth Sleepiness Scale
        </CardTitle>
        <div className="space-y-3 pt-2">
          <div className="flex justify-between text-sm text-sage-700 font-medium">
            <span>Situation {currentQuestion + 1} of {epworthQuestions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-3 bg-sage-100" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6 p-6">
        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 p-5 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">Sleepiness Assessment Instructions</h4>
          <p className="text-blue-800">
            <strong>How likely are you to doze off or fall asleep</strong> in the following situations, in contrast to feeling just tired?
          </p>
          <p className="text-sm text-blue-700 mt-2">
            This refers to your usual way of life in recent times. Even if you haven't done some of these activities recently, 
            try to work out how they would have affected you.
          </p>
        </div>

        {/* Current Question */}
        <div className="bg-white border border-gray-200 p-6 rounded-lg">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4 leading-relaxed">{currentQ.situation}</h3>
            <div className="text-lg text-gray-700 italic">
              "How likely are you to doze off or fall asleep in this situation?"
            </div>
          </div>
          
          <RadioGroup
            value={answers[currentQ.id]?.toString() || ""}
            onValueChange={(value) => handleAnswer(currentQ.id, parseInt(value))}
            className="space-y-3"
          >
            {scoreOptions.map((option) => (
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
          <p className="font-semibold mb-1">About the Epworth Sleepiness Scale:</p>
          <p>
            The Epworth Sleepiness Scale is a validated questionnaire used to measure daytime sleepiness. 
            It assesses the likelihood of falling asleep in eight different situations that most people engage in during their daily lives.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
