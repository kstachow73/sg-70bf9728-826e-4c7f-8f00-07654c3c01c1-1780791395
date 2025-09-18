
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info, Heart, Phone, MessageSquare } from "lucide-react";

interface PHQ2Question {
  id: number;
  text: string;
}

interface PHQ2Result {
  score: number;
  severity: "minimal" | "positive";
  description: string;
  recommendations: string[];
  riskLevel: "low" | "high";
  clinicalInterpretation: string;
  needsFullPHQ9: boolean;
}

// Official PHQ-2 questions - first two questions of PHQ-9
const phq2Questions: PHQ2Question[] = [
  { id: 1, text: "Little interest or pleasure in doing things" },
  { id: 2, text: "Feeling down, depressed, or hopeless" }
];

// Official PHQ-2 response options with validated scoring
const scoreOptions = [
  { value: "0", label: "Not at all", points: 0 },
  { value: "1", label: "Several days", points: 1 },
  { value: "2", label: "More than half the days", points: 2 },
  { value: "3", label: "Nearly every day", points: 3 }
];

export default function PHQ2Assessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<PHQ2Result | null>(null);

  const handleAnswer = (questionId: number, points: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: points }));
  };

  const nextQuestion = () => {
    if (currentQuestion < phq2Questions.length - 1) {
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

  // PHQ-2 scoring algorithm based on Kroenke et al. (2003) validation study
  const calculateResult = () => {
    const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0);
    
    let severity: PHQ2Result["severity"];
    let description: string;
    let clinicalInterpretation: string;
    let recommendations: string[];
    let riskLevel: PHQ2Result["riskLevel"] = "low";
    let needsFullPHQ9 = false;

    // Official PHQ-2 scoring: ≥3 indicates positive screen (88% sensitivity, 88% specificity)
    if (totalScore >= 0 && totalScore <= 2) {
      severity = "minimal";
      clinicalInterpretation = "Negative screen for depression. Low likelihood of major depressive disorder.";
      description = "Your responses suggest a low likelihood of depression. This is a negative screening result.";
      recommendations = [
        "Continue maintaining healthy lifestyle habits",
        "Regular exercise and good sleep hygiene",
        "Stay connected with supportive relationships",
        "Practice stress management techniques",
        "Monitor mood changes over time"
      ];
      riskLevel = "low";
      needsFullPHQ9 = false;
    } else if (totalScore >= 3 && totalScore <= 6) {
      severity = "positive";
      clinicalInterpretation = "Positive screen for depression. Indicates possible major depressive disorder requiring further evaluation.";
      description = "Your responses suggest possible depression symptoms that warrant further assessment and professional evaluation.";
      recommendations = [
        "RECOMMENDED: Complete the full PHQ-9 assessment for detailed evaluation",
        "Consider speaking with a mental health professional or your healthcare provider",
        "Schedule an appointment for comprehensive mental health evaluation",
        "Monitor symptoms closely and seek help if they worsen",
        "Maintain social connections and support systems",
        "Practice self-care and stress reduction techniques"
      ];
      riskLevel = "high";
      needsFullPHQ9 = true;
    }

    setResult({
      score: totalScore,
      severity,
      description,
      clinicalInterpretation,
      recommendations,
      riskLevel,
      needsFullPHQ9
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
      case "minimal": return "text-green-700 bg-green-50 border-green-300";
      case "positive": return "text-orange-700 bg-orange-50 border-orange-300";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "minimal": return <CheckCircle className="w-5 h-5" />;
      case "positive": return <AlertTriangle className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  if (isComplete && result) {
    return (
      <Card className="w-full max-w-3xl mx-auto">
        <CardHeader className="bg-sage-50 border-b">
          <CardTitle className="text-center flex items-center justify-center gap-2 text-sage-800">
            <Heart className="w-6 h-6" />
            PHQ-2 Assessment Results
          </CardTitle>
          <p className="text-center text-sm text-sage-600">
            Quick Depression Screen - Based on responses over the past 2 weeks
          </p>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {/* Score Display */}
          <div className="text-center">
            <div className="text-5xl font-bold text-sage-700 mb-2">{result.score}<span className="text-2xl text-sage-500">/6</span></div>
            <Badge className={`${getSeverityColor(result.severity)} border-2 px-4 py-2 text-base font-semibold`}>
              <div className="flex items-center gap-2">
                {getSeverityIcon(result.severity)}
                <span className="capitalize">
                  {result.severity === "positive" ? "Positive Screen" : "Negative Screen"}
                </span>
              </div>
            </Badge>
          </div>

          {/* Full PHQ-9 Recommendation */}
          {result.needsFullPHQ9 && (
            <div className="bg-yellow-50 border-2 border-yellow-400 p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3 text-yellow-800 font-bold mb-4">
                <AlertTriangle className="w-7 h-7" />
                <span className="text-lg">FURTHER ASSESSMENT RECOMMENDED</span>
              </div>
              <p className="text-yellow-800 font-semibold mb-4 text-base">
                Your PHQ-2 results suggest possible depression. A complete PHQ-9 assessment is recommended for detailed evaluation.
              </p>
              <Button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-3">
                Take Complete PHQ-9 Assessment
              </Button>
            </div>
          )}

          {/* Clinical Interpretation */}
          <div className="bg-blue-50 border border-blue-200 p-5 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
              <Info className="w-5 h-5" />
              Clinical Interpretation
            </h3>
            <p className="text-blue-800 font-medium mb-2">{result.clinicalInterpretation}</p>
            <p className="text-blue-700">{result.description}</p>
          </div>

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

          {/* Positive Screen Notice */}
          {result.severity === "positive" && (
            <div className="bg-orange-50 border-l-4 border-orange-400 p-5 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-orange-900 mb-2">Important Notice</h4>
                  <p className="text-orange-800 leading-relaxed">
                    A positive PHQ-2 screen indicates the need for further assessment. This brief screening tool 
                    has identified potential depression symptoms that should be evaluated by a mental health professional.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Crisis Resources */}
          <div className="bg-red-50 border border-red-300 p-5 rounded-lg">
            <div className="flex items-center gap-3 text-red-800 font-semibold mb-3">
              <Phone className="w-5 h-5" />
              <span>Crisis Support Available 24/7</span>
            </div>
            <p className="text-red-700 text-sm mb-3">
              If you're having thoughts of self-harm or suicide, please reach out immediately:
            </p>
            <div className="grid md:grid-cols-2 gap-3 text-red-800 text-sm">
              <div className="flex items-center gap-2 bg-white p-2 rounded">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <div>
                  <div className="font-semibold">Crisis Hotline: 988</div>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-white p-2 rounded">
                <MessageSquare className="w-4 h-4 flex-shrink-0" />
                <div>
                  <div className="font-semibold">Text HELLO to 741741</div>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
            <Button onClick={resetAssessment} variant="outline" className="flex-1 py-3">
              Take Assessment Again
            </Button>
            {result.needsFullPHQ9 ? (
              <Button className="flex-1 py-3 bg-yellow-600 hover:bg-yellow-700 text-white">
                Complete PHQ-9
              </Button>
            ) : (
              <Button className="flex-1 py-3 bg-sage-600 hover:bg-sage-700 text-white">
                Find Resources
              </Button>
            )}
            <Button variant="outline" className="flex-1 py-3 border-sage-300 text-sage-700 hover:bg-sage-50">
              Contact Therapist
            </Button>
          </div>

          {/* Clinical Disclaimer */}
          <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
            <p className="font-semibold mb-1">Clinical Validation & Disclaimer:</p>
            <p className="mb-2">
              The PHQ-2 is a validated brief depression screening instrument (Kroenke et al., 2003). 
              Validation study: <em>Medical Care</em>, 41(11), 1284-1292. Sensitivity: 88%, Specificity: 88%.
            </p>
            <p>
              <strong>Important:</strong> This is a screening tool only and does not constitute a medical diagnosis. 
              Results should be discussed with a qualified mental health professional. If you are in crisis, please seek immediate help.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Assessment Questions Interface
  const progress = ((currentQuestion + 1) / phq2Questions.length) * 100;
  const currentQ = phq2Questions[currentQuestion];
  const hasAnswered = answers[currentQ.id] !== undefined;
  const isLastQuestion = currentQuestion === phq2Questions.length - 1;

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader className="bg-sage-50 border-b">
        <CardTitle className="flex items-center gap-2 text-sage-800">
          <Heart className="w-6 h-6" />
          PHQ-2 Quick Depression Screen
        </CardTitle>
        <div className="space-y-3 pt-2">
          <div className="flex justify-between text-sm text-sage-700 font-medium">
            <span>Question {currentQuestion + 1} of {phq2Questions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-3 bg-sage-100" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6 p-6">
        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 p-5 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">Quick Assessment Instructions</h4>
          <p className="text-blue-800">
            <strong>Over the last 2 weeks,</strong> how often have you been bothered by the following problem?
          </p>
          <p className="text-sm text-blue-700 mt-2">
            This is a brief 2-question screening. If positive, a complete PHQ-9 assessment will be recommended.
          </p>
        </div>

        {/* Current Question */}
        <div className="bg-white border border-gray-200 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-6 text-gray-900 leading-relaxed">{currentQ.text}</h3>
          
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
            {isLastQuestion ? "Get Results →" : "Next →"}
          </Button>
        </div>

        {/* Clinical Information */}
        <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
          <p className="font-semibold mb-1">About PHQ-2:</p>
          <p>
            The Patient Health Questionnaire-2 (PHQ-2) is a validated brief depression screening tool. 
            It uses the first two questions of the PHQ-9 and serves as an efficient first-step screening instrument.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
