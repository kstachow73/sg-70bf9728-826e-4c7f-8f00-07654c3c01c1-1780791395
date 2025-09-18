
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info, Brain, Phone, MessageSquare } from "lucide-react";

interface DASS21Question {
  id: number;
  text: string;
  subscale: "depression" | "anxiety" | "stress";
}

interface DASS21Result {
  totalScore: number;
  depressionScore: number;
  anxietyScore: number;
  stressScore: number;
  depressionSeverity: string;
  anxietySeverity: string;
  stressSeverity: string;
  overallRiskLevel: "low" | "medium" | "high";
  recommendations: string[];
  clinicalInterpretation: string;
}

// Official DASS-21 questions with subscale mapping
const dass21Questions: DASS21Question[] = [
  { id: 1, text: "I found it hard to wind down", subscale: "stress" },
  { id: 2, text: "I was aware of dryness of my mouth", subscale: "anxiety" },
  { id: 3, text: "I couldn't seem to experience any positive feeling at all", subscale: "depression" },
  { id: 4, text: "I experienced breathing difficulty (e.g. excessively rapid breathing, breathlessness in the absence of physical exertion)", subscale: "anxiety" },
  { id: 5, text: "I found it difficult to work up the initiative to do things", subscale: "depression" },
  { id: 6, text: "I tended to over-react to situations", subscale: "stress" },
  { id: 7, text: "I experienced trembling (e.g. in the hands)", subscale: "anxiety" },
  { id: 8, text: "I felt that I was using a lot of nervous energy", subscale: "stress" },
  { id: 9, text: "I was worried about situations in which I might panic and make a fool of myself", subscale: "anxiety" },
  { id: 10, text: "I felt that I had nothing to look forward to", subscale: "depression" },
  { id: 11, text: "I found myself getting agitated", subscale: "stress" },
  { id: 12, text: "I found it difficult to relax", subscale: "stress" },
  { id: 13, text: "I felt down-hearted and blue", subscale: "depression" },
  { id: 14, text: "I was intolerant of anything that kept me from getting on with what I was doing", subscale: "stress" },
  { id: 15, text: "I felt I was close to panic", subscale: "anxiety" },
  { id: 16, text: "I was unable to become enthusiastic about anything", subscale: "depression" },
  { id: 17, text: "I felt I wasn't worth much as a person", subscale: "depression" },
  { id: 18, text: "I felt that I was rather touchy", subscale: "stress" },
  { id: 19, text: "I was aware of the action of my heart in the absence of physical exertion (e.g. sense of heart rate increase, heart missing a beat)", subscale: "anxiety" },
  { id: 20, text: "I felt scared without any good reason", subscale: "anxiety" },
  { id: 21, text: "I felt that life was meaningless", subscale: "depression" }
];

// DASS-21 response options (multiply by 2 for DASS-42 equivalent)
const scoreOptions = [
  { value: "0", label: "Did not apply to me at all", points: 0 },
  { value: "1", label: "Applied to me to some degree, or some of the time", points: 1 },
  { value: "2", label: "Applied to me to a considerable degree, or a good part of time", points: 2 },
  { value: "3", label: "Applied to me very much, or most of the time", points: 3 }
];

export default function DASS21Assessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<DASS21Result | null>(null);

  const handleAnswer = (questionId: number, points: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: points }));
  };

  const nextQuestion = () => {
    if (currentQuestion < dass21Questions.length - 1) {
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

  // DASS-21 scoring algorithm based on Lovibond & Lovibond (1995)
  const calculateResult = () => {
    // Calculate subscale scores (multiply by 2 for DASS-42 equivalent)
    let depressionScore = 0;
    let anxietyScore = 0;
    let stressScore = 0;

    dass21Questions.forEach(question => {
      const answer = answers[question.id] || 0;
      const adjustedScore = answer * 2; // Convert to DASS-42 equivalent

      switch (question.subscale) {
        case "depression":
          depressionScore += adjustedScore;
          break;
        case "anxiety":
          anxietyScore += adjustedScore;
          break;
        case "stress":
          stressScore += adjustedScore;
          break;
      }
    });

    const totalScore = depressionScore + anxietyScore + stressScore;

    // Determine severity levels using official cutoffs
    const getDepressionSeverity = (score: number) => {
      if (score <= 9) return "Normal";
      if (score <= 13) return "Mild";
      if (score <= 20) return "Moderate";
      if (score <= 27) return "Severe";
      return "Extremely Severe";
    };

    const getAnxietySeverity = (score: number) => {
      if (score <= 7) return "Normal";
      if (score <= 9) return "Mild";
      if (score <= 14) return "Moderate";
      if (score <= 19) return "Severe";
      return "Extremely Severe";
    };

    const getStressSeverity = (score: number) => {
      if (score <= 14) return "Normal";
      if (score <= 18) return "Mild";
      if (score <= 25) return "Moderate";
      if (score <= 33) return "Severe";
      return "Extremely Severe";
    };

    const depressionSeverity = getDepressionSeverity(depressionScore);
    const anxietySeverity = getAnxietySeverity(anxietyScore);
    const stressSeverity = getStressSeverity(stressScore);

    // Determine overall risk level
    const severityLevels = [depressionSeverity, anxietySeverity, stressSeverity];
    const hasExtremeSevere = severityLevels.includes("Extremely Severe");
    const hasSevere = severityLevels.includes("Severe");
    const hasModerate = severityLevels.includes("Moderate");

    let overallRiskLevel: "low" | "medium" | "high" = "low";
    if (hasExtremeSevere || hasSevere) {
      overallRiskLevel = "high";
    } else if (hasModerate) {
      overallRiskLevel = "medium";
    }

    // Generate clinical interpretation
    let clinicalInterpretation = "DASS-21 Results: ";
    if (depressionScore <= 9 && anxietyScore <= 7 && stressScore <= 14) {
      clinicalInterpretation += "All subscale scores are within normal ranges.";
    } else {
      const elevatedScales = [];
      if (depressionScore > 9) elevatedScales.push(`Depression (${depressionSeverity})`);
      if (anxietyScore > 7) elevatedScales.push(`Anxiety (${anxietySeverity})`);
      if (stressScore > 14) elevatedScales.push(`Stress (${stressSeverity})`);
      clinicalInterpretation += `Elevated scores in: ${elevatedScales.join(", ")}.`;
    }

    // Generate recommendations
    const recommendations: string[] = [];
    
    if (overallRiskLevel === "low") {
      recommendations.push("Continue maintaining healthy coping strategies and self-care practices");
      recommendations.push("Regular exercise, good sleep hygiene, and stress management");
      recommendations.push("Monitor symptoms and seek help if they increase");
    } else if (overallRiskLevel === "medium") {
      recommendations.push("Consider speaking with a mental health professional for assessment");
      recommendations.push("Implement targeted coping strategies for elevated areas");
      recommendations.push("Practice relaxation techniques and stress reduction methods");
      recommendations.push("Monitor symptoms closely and seek help if they worsen");
    } else {
      recommendations.push("Professional mental health evaluation is strongly recommended");
      recommendations.push("Contact a mental health provider or your healthcare physician");
      recommendations.push("Consider comprehensive treatment including therapy and/or medication");
      recommendations.push("Ensure you have adequate support systems in place");
    }

    if (depressionScore > 20 || anxietyScore > 14 || stressScore > 25) {
      recommendations.unshift("IMPORTANT: Severe symptoms detected - professional help recommended promptly");
    }

    setResult({
      totalScore,
      depressionScore,
      anxietyScore,
      stressScore,
      depressionSeverity,
      anxietySeverity,
      stressSeverity,
      overallRiskLevel,
      recommendations,
      clinicalInterpretation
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
      case "Normal": return "text-green-700 bg-green-50 border-green-300";
      case "Mild": return "text-yellow-700 bg-yellow-50 border-yellow-300";
      case "Moderate": return "text-orange-700 bg-orange-50 border-orange-300";
      case "Severe": return "text-red-700 bg-red-50 border-red-300";
      case "Extremely Severe": return "text-red-800 bg-red-100 border-red-400";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  if (isComplete && result) {
    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="bg-sage-50 border-b">
          <CardTitle className="text-center flex items-center justify-center gap-2 text-sage-800">
            <Brain className="w-6 h-6" />
            DASS-21 Assessment Results
          </CardTitle>
          <p className="text-center text-sm text-sage-600">
            Depression, Anxiety & Stress Scales - Based on responses over the past week
          </p>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {/* Subscale Scores */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-sage-700 mb-2">{result.depressionScore}<span className="text-lg text-sage-500">/42</span></div>
              <Badge className={`${getSeverityColor(result.depressionSeverity)} border-2 px-3 py-1 text-sm font-semibold mb-2`}>
                {result.depressionSeverity}
              </Badge>
              <div className="text-sm font-medium text-gray-700">Depression</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-sage-700 mb-2">{result.anxietyScore}<span className="text-lg text-sage-500">/42</span></div>
              <Badge className={`${getSeverityColor(result.anxietySeverity)} border-2 px-3 py-1 text-sm font-semibold mb-2`}>
                {result.anxietySeverity}
              </Badge>
              <div className="text-sm font-medium text-gray-700">Anxiety</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-sage-700 mb-2">{result.stressScore}<span className="text-lg text-sage-500">/42</span></div>
              <Badge className={`${getSeverityColor(result.stressSeverity)} border-2 px-3 py-1 text-sm font-semibold mb-2`}>
                {result.stressSeverity}
              </Badge>
              <div className="text-sm font-medium text-gray-700">Stress</div>
            </div>
          </div>

          {/* Clinical Interpretation */}
          <div className="bg-blue-50 border border-blue-200 p-5 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
              <Info className="w-5 h-5" />
              Clinical Interpretation
            </h3>
            <p className="text-blue-800 font-medium">{result.clinicalInterpretation}</p>
          </div>

          {/* High Risk Notice */}
          {result.overallRiskLevel === "high" && (
            <div className="bg-orange-50 border-l-4 border-orange-400 p-5 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-orange-900 mb-2">Important Clinical Notice</h4>
                  <p className="text-orange-800 leading-relaxed">
                    Your responses indicate significant symptoms in one or more areas that warrant professional evaluation. 
                    Mental health conditions are treatable, and effective help is available.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Recommendations */}
          <div className="bg-white border border-gray-200 p-5 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-4">Recommended Next Steps:</h3>
            <ul className="space-y-3">
              {result.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                    rec.includes("IMPORTANT") ? "bg-red-600" : "bg-sage-600"
                  }`}></div>
                  <span className={`${
                    rec.includes("IMPORTANT") ? "text-red-800 font-semibold" : "text-gray-700"
                  } leading-relaxed`}>
                    {rec}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Crisis Resources */}
          {result.overallRiskLevel === "high" && (
            <div className="bg-red-50 border border-red-300 p-5 rounded-lg">
              <div className="flex items-center gap-3 text-red-800 font-semibold mb-3">
                <Phone className="w-5 h-5" />
                <span>Crisis Support Available 24/7</span>
              </div>
              <p className="text-red-700 text-sm mb-3">
                If you're having thoughts of self-harm or feeling overwhelmed, please reach out:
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
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
            <Button onClick={resetAssessment} variant="outline" className="flex-1 py-3">
              Take Assessment Again
            </Button>
            <Button className="flex-1 py-3 bg-sage-600 hover:bg-sage-700 text-white">
              Find Resources
            </Button>
            <Button variant="outline" className="flex-1 py-3 border-sage-300 text-sage-700 hover:bg-sage-50">
              Contact Therapist
            </Button>
          </div>

          {/* Clinical Disclaimer */}
          <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
            <p className="font-semibold mb-1">Clinical Validation & Disclaimer:</p>
            <p className="mb-2">
              The DASS-21 is a validated psychological assessment tool developed by Lovibond & Lovibond (1995). 
              Validation study: <em>Behaviour Research and Therapy</em>, 33(3), 335-343.
            </p>
            <p>
              <strong>Important:</strong> This screening tool is for informational purposes only and does not constitute a medical diagnosis. 
              Results should be discussed with a qualified mental health professional. If you are in crisis, please seek immediate help.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Assessment Questions Interface
  const progress = ((currentQuestion + 1) / dass21Questions.length) * 100;
  const currentQ = dass21Questions[currentQuestion];
  const hasAnswered = answers[currentQ.id] !== undefined;
  const isLastQuestion = currentQuestion === dass21Questions.length - 1;

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader className="bg-sage-50 border-b">
        <CardTitle className="flex items-center gap-2 text-sage-800">
          <Brain className="w-6 h-6" />
          DASS-21 Assessment
        </CardTitle>
        <div className="space-y-3 pt-2">
          <div className="flex justify-between text-sm text-sage-700 font-medium">
            <span>Question {currentQuestion + 1} of {dass21Questions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-3 bg-sage-100" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6 p-6">
        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 p-5 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">Assessment Instructions</h4>
          <p className="text-blue-800">
            <strong>Please read each statement and select how much the statement applied to you over the past week.</strong>
          </p>
          <p className="text-sm text-blue-700 mt-2">
            There are no right or wrong answers. Do not spend too much time on any statement.
          </p>
        </div>

        {/* Current Question */}
        <div className="bg-white border border-gray-200 p-6 rounded-lg">
          <div className="flex items-start gap-3 mb-6">
            <Badge variant="outline" className="text-xs font-semibold border-sage-300 text-sage-700 px-2 py-1 mt-1">
              {currentQ.subscale.toUpperCase()}
            </Badge>
            <h3 className="text-xl font-semibold text-gray-900 leading-relaxed flex-1">{currentQ.text}</h3>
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
                      {option.points}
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
          <p className="font-semibold mb-1">About DASS-21:</p>
          <p>
            The Depression, Anxiety & Stress Scales (DASS-21) is a validated assessment tool that measures three related 
            negative emotional states. It provides separate scores for depression, anxiety, and stress subscales.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
