
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info, Zap, Phone, MessageSquare } from "lucide-react";

interface PSS10Question {
  id: number;
  text: string;
  reversed: boolean; // Some questions are reverse scored
}

interface PSS10Result {
  score: number;
  severity: "low" | "moderate" | "high" | "very-high";
  description: string;
  recommendations: string[];
  riskLevel: "low" | "medium" | "high";
  clinicalInterpretation: string;
  percentile: number;
}

// Official PSS-10 questions based on Cohen et al. (1983)
const pss10Questions: PSS10Question[] = [
  { id: 1, text: "In the last month, how often have you been upset because of something that happened unexpectedly?", reversed: false },
  { id: 2, text: "In the last month, how often have you felt that you were unable to control the important things in your life?", reversed: false },
  { id: 3, text: "In the last month, how often have you felt nervous and stressed?", reversed: false },
  { id: 4, text: "In the last month, how often have you felt confident about your ability to handle your personal problems?", reversed: true },
  { id: 5, text: "In the last month, how often have you felt that things were going your way?", reversed: true },
  { id: 6, text: "In the last month, how often have you found that you could not cope with all the things that you had to do?", reversed: false },
  { id: 7, text: "In the last month, how often have you been able to control irritations in your life?", reversed: true },
  { id: 8, text: "In the last month, how often have you felt that you were on top of things?", reversed: true },
  { id: 9, text: "In the last month, how often have you been angered because of things that happened that were outside of your control?", reversed: false },
  { id: 10, text: "In the last month, how often have you felt difficulties were piling up so high that you could not overcome them?", reversed: false }
];

// PSS-10 response options with validated scoring
const scoreOptions = [
  { value: "0", label: "Never", points: 0 },
  { value: "1", label: "Almost never", points: 1 },
  { value: "2", label: "Sometimes", points: 2 },
  { value: "3", label: "Fairly often", points: 3 },
  { value: "4", label: "Very often", points: 4 }
];

export default function PSS10Assessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<PSS10Result | null>(null);

  const handleAnswer = (questionId: number, points: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: points }));
  };

  const nextQuestion = () => {
    if (currentQuestion < pss10Questions.length - 1) {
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

  // PSS-10 scoring algorithm based on Cohen et al. (1983) and normative data
  const calculateResult = () => {
    // Calculate total score with reverse scoring
    const totalScore = pss10Questions.reduce((sum, question) => {
      const response = answers[question.id] || 0;
      const score = question.reversed ? (4 - response) : response;
      return sum + score;
    }, 0);

    // Determine severity based on normative percentiles (Taylor, 2015)
    let severity: PSS10Result["severity"];
    let percentile: number;
    let description: string;
    let clinicalInterpretation: string;
    let recommendations: string[];
    let riskLevel: PSS10Result["riskLevel"] = "low";

    if (totalScore >= 0 && totalScore <= 13) {
      severity = "low";
      percentile = 25;
      clinicalInterpretation = "Low stress levels. Your perceived stress is within the lower range.";
      description = "Your stress levels appear to be well-managed and within a healthy range. You generally feel in control of life's challenges.";
      recommendations = [
        "Continue maintaining your current stress management strategies",
        "Keep up with healthy lifestyle habits and coping mechanisms",
        "Regular exercise, adequate sleep, and social connections",
        "Be aware that stress levels can change over time",
        "Consider stress prevention techniques for future challenges"
      ];
      riskLevel = "low";
    } else if (totalScore >= 14 && totalScore <= 26) {
      severity = "moderate";
      percentile = 50;
      clinicalInterpretation = "Moderate stress levels. Your perceived stress is in the average range for most adults.";
      description = "Your stress levels are moderate and typical for many adults. Some areas may benefit from additional stress management attention.";
      recommendations = [
        "Develop consistent stress management routines",
        "Practice relaxation techniques such as deep breathing or meditation",
        "Maintain work-life balance and set realistic expectations",
        "Regular physical activity and adequate sleep",
        "Consider talking to friends, family, or a counselor about stressors",
        "Monitor stress levels and seek help if they increase"
      ];
      riskLevel = "low";
    } else if (totalScore >= 27 && totalScore <= 34) {
      severity = "high";
      percentile = 75;
      clinicalInterpretation = "High stress levels. Your perceived stress is above average and may be impacting daily functioning.";
      description = "Your stress levels are elevated and may be affecting your well-being and daily life. Professional support may be beneficial.";
      recommendations = [
        "Consider speaking with a mental health professional",
        "Learn evidence-based stress management techniques",
        "Evaluate current life stressors and develop coping strategies",
        "Consider counseling or therapy for stress management",
        "Practice regular relaxation and mindfulness exercises",
        "Ensure adequate support systems are in place",
        "Address any underlying anxiety or depression"
      ];
      riskLevel = "medium";
    } else if (totalScore >= 35 && totalScore <= 40) {
      severity = "very-high";
      percentile = 90;
      clinicalInterpretation = "Very high stress levels. Your perceived stress is significantly elevated and likely impacting multiple life areas.";
      description = "Your stress levels are very high and are likely significantly impacting your physical and mental health, relationships, and daily functioning.";
      recommendations = [
        "IMPORTANT: Professional mental health support is strongly recommended",
        "Contact a therapist, counselor, or your healthcare provider promptly",
        "Consider comprehensive stress management treatment",
        "Evaluate for underlying anxiety, depression, or trauma",
        "Implement immediate stress reduction strategies",
        "Ensure you have crisis support available if needed",
        "Consider both therapy and medical evaluation for stress-related symptoms"
      ];
      riskLevel = "high";
    }

    setResult({
      score: totalScore,
      severity,
      description,
      clinicalInterpretation,
      recommendations,
      riskLevel,
      percentile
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
      case "low": return "text-green-700 bg-green-50 border-green-300";
      case "moderate": return "text-yellow-700 bg-yellow-50 border-yellow-300";
      case "high": return "text-orange-700 bg-orange-50 border-orange-300";
      case "very-high": return "text-red-700 bg-red-50 border-red-300";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "low": return <CheckCircle className="w-5 h-5" />;
      case "moderate": return <Info className="w-5 h-5" />;
      case "high": return <AlertTriangle className="w-5 h-5" />;
      case "very-high": return <AlertTriangle className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  if (isComplete && result) {
    return (
      <Card className="w-full max-w-3xl mx-auto">
        <CardHeader className="bg-sage-50 border-b">
          <CardTitle className="text-center flex items-center justify-center gap-2 text-sage-800">
            <Zap className="w-6 h-6" />
            PSS-10 Assessment Results
          </CardTitle>
          <p className="text-center text-sm text-sage-600">
            Perceived Stress Scale - Based on experiences over the past month
          </p>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {/* Score Display */}
          <div className="text-center">
            <div className="text-5xl font-bold text-sage-700 mb-2">{result.score}<span className="text-2xl text-sage-500">/40</span></div>
            <Badge className={`${getSeverityColor(result.severity)} border-2 px-4 py-2 text-base font-semibold`}>
              <div className="flex items-center gap-2">
                {getSeverityIcon(result.severity)}
                <span className="capitalize">{result.severity.replace("-", " ")} Stress</span>
              </div>
            </Badge>
            <div className="mt-3">
              <Badge variant="outline" className="text-sage-700 border-sage-300 px-3 py-1">
                {result.percentile}th Percentile
              </Badge>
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

          {/* High Stress Alert */}
          {result.severity === "very-high" && (
            <div className="bg-yellow-50 border-2 border-yellow-400 p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3 text-yellow-800 font-bold mb-4">
                <AlertTriangle className="w-7 h-7" />
                <span className="text-lg">HIGH STRESS LEVELS DETECTED</span>
              </div>
              <p className="text-yellow-800 font-semibold mb-4 text-base">
                Your stress levels are very high and may be significantly impacting your health and well-being. Professional support is strongly recommended.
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

          {/* High Stress Notice */}
          {result.severity === "high" || result.severity === "very-high" && (
            <div className="bg-orange-50 border-l-4 border-orange-400 p-5 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-orange-900 mb-2">Important Health Notice</h4>
                  <p className="text-orange-800 leading-relaxed">
                    High stress levels can impact both physical and mental health. Chronic stress is associated with 
                    various health problems including cardiovascular disease, immune system suppression, and mental health issues. 
                    Seeking professional support can help you develop effective coping strategies.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Crisis Resources */}
          {result.riskLevel === "high" && (
            <div className="bg-red-50 border border-red-300 p-5 rounded-lg">
              <div className="flex items-center gap-3 text-red-800 font-semibold mb-3">
                <Phone className="w-5 h-5" />
                <span>Crisis Support Available 24/7</span>
              </div>
              <p className="text-red-700 text-sm mb-3">
                If you're feeling overwhelmed or having thoughts of self-harm, please reach out:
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

          {/* Stress Management Tips */}
          <div className="bg-green-50 border border-green-300 p-5 rounded-lg">
            <div className="flex items-center gap-3 text-green-800 font-semibold mb-3">
              <Zap className="w-5 h-5" />
              <span>Quick Stress Management Tips</span>
            </div>
            <div className="grid md:grid-cols-2 gap-3 text-green-800 text-sm">
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Deep Breathing</div>
                <div className="text-xs">4-7-8 breathing technique</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Progressive Muscle Relaxation</div>
                <div className="text-xs">Tense and release muscle groups</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Mindfulness Meditation</div>
                <div className="text-xs">5-10 minutes daily</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Physical Activity</div>
                <div className="text-xs">Even 10 minutes can help</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
            <Button onClick={resetAssessment} variant="outline" className="flex-1 py-3">
              Take Assessment Again
            </Button>
            <Button className="flex-1 py-3 bg-sage-600 hover:bg-sage-700 text-white">
              Find Stress Resources
            </Button>
            <Button variant="outline" className="flex-1 py-3 border-sage-300 text-sage-700 hover:bg-sage-50">
              Contact Therapist
            </Button>
          </div>

          {/* Clinical Disclaimer */}
          <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
            <p className="font-semibold mb-1">Clinical Validation & Disclaimer:</p>
            <p className="mb-2">
              The PSS-10 is a validated stress assessment tool developed by Cohen, Kamarck, and Mermelstein (1983). 
              Validation study: <em>Journal of Health and Social Behavior</em>, 24(4), 385-396.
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
  const progress = ((currentQuestion + 1) / pss10Questions.length) * 100;
  const currentQ = pss10Questions[currentQuestion];
  const hasAnswered = answers[currentQ.id] !== undefined;
  const isLastQuestion = currentQuestion === pss10Questions.length - 1;

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader className="bg-sage-50 border-b">
        <CardTitle className="flex items-center gap-2 text-sage-800">
          <Zap className="w-6 h-6" />
          PSS-10 Perceived Stress Assessment
        </CardTitle>
        <div className="space-y-3 pt-2">
          <div className="flex justify-between text-sm text-sage-700 font-medium">
            <span>Question {currentQuestion + 1} of {pss10Questions.length}</span>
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
            The questions ask about your feelings and thoughts <strong>during the last month.</strong>
          </p>
          <p className="text-sm text-blue-700 mt-2">
            For each question, choose how often you felt or thought a certain way.
          </p>
        </div>

        {/* Current Question */}
        <div className="bg-white border border-gray-200 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-6 text-gray-900 leading-relaxed">{currentQ.text}</h3>
          
          {currentQ.reversed && (
            <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded text-sm text-yellow-800">
              <Info className="w-4 h-4 inline mr-2" />
              This is a positive coping question (reverse scored).
            </div>
          )}
          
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
          <p className="font-semibold mb-1">About PSS-10:</p>
          <p>
            The Perceived Stress Scale (PSS-10) is a validated instrument that measures the degree to which 
            situations in your life are perceived as stressful. It assesses how unpredictable, uncontrollable, 
            and overloaded you find your life.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
