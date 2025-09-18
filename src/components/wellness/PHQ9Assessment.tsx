
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info, Heart, Phone, MessageSquare } from "lucide-react";

interface PHQ9Question {
  id: number;
  text: string;
}

interface PHQ9Result {
  score: number;
  severity: "minimal" | "mild" | "moderate" | "moderately-severe" | "severe";
  description: string;
  recommendations: string[];
  riskLevel: "low" | "medium" | "high";
  clinicalInterpretation: string;
}

// Official PHQ-9 questions as published in Kroenke et al. (2001)
const phq9Questions: PHQ9Question[] = [
  { id: 1, text: "Little interest or pleasure in doing things" },
  { id: 2, text: "Feeling down, depressed, or hopeless" },
  { id: 3, text: "Trouble falling or staying asleep, or sleeping too much" },
  { id: 4, text: "Feeling tired or having little energy" },
  { id: 5, text: "Poor appetite or overeating" },
  { id: 6, text: "Feeling bad about yourself - or that you are a failure or have let yourself or your family down" },
  { id: 7, text: "Trouble concentrating on things, such as reading the newspaper or watching television" },
  { id: 8, text: "Moving or speaking so slowly that other people could have noticed. Or the opposite - being so fidgety or restless that you have been moving around a lot more than usual" },
  { id: 9, text: "Thoughts that you would be better off dead, or of hurting yourself" }
];

// Official PHQ-9 response options with validated scoring
const scoreOptions = [
  { value: "0", label: "Not at all", points: 0 },
  { value: "1", label: "Several days", points: 1 },
  { value: "2", label: "More than half the days", points: 2 },
  { value: "3", label: "Nearly every day", points: 3 }
];

export default function PHQ9Assessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<PHQ9Result | null>(null);

  const handleAnswer = (questionId: number, points: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: points }));
  };

  const nextQuestion = () => {
    if (currentQuestion < phq9Questions.length - 1) {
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

  // PHQ-9 scoring algorithm based on Kroenke et al. (2001) validation study
  const calculateResult = () => {
    const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0);
    const suicidalIdeation = answers[9] > 0; // Question 9 about self-harm thoughts
    
    let severity: PHQ9Result["severity"];
    let description: string;
    let clinicalInterpretation: string;
    let recommendations: string[];
    let riskLevel: PHQ9Result["riskLevel"] = "low";

    // Official PHQ-9 severity ranges from validation research
    if (totalScore >= 0 && totalScore <= 4) {
      severity = "minimal";
      clinicalInterpretation = "Minimal depression. Score suggests little to no depression symptoms.";
      description = "Your responses indicate minimal depression symptoms. This score is within the normal range for most people.";
      recommendations = [
        "Continue maintaining healthy lifestyle habits",
        "Regular exercise and good sleep hygiene",
        "Stay connected with supportive relationships",
        "Practice stress management techniques",
        "Monitor mood changes over time"
      ];
      riskLevel = "low";
    } else if (totalScore >= 5 && totalScore <= 9) {
      severity = "mild";
      clinicalInterpretation = "Mild depression. Score suggests mild depression symptoms that may warrant attention.";
      description = "Your responses suggest mild depression symptoms. While these symptoms may be manageable, monitoring and self-care strategies are recommended.";
      recommendations = [
        "Consider speaking with a mental health professional",
        "Increase physical activity and social engagement",
        "Maintain regular sleep and meal schedules",
        "Practice relaxation and stress reduction techniques",
        "Consider counseling or therapy for additional support",
        "Monitor symptoms - seek help if they worsen"
      ];
      riskLevel = "low";
    } else if (totalScore >= 10 && totalScore <= 14) {
      severity = "moderate";
      clinicalInterpretation = "Moderate depression. Score indicates moderate depression that typically requires professional treatment.";
      description = "Your responses indicate moderate depression symptoms that are likely interfering with your daily functioning and quality of life.";
      recommendations = [
        "Professional counseling or therapy is recommended",
        "Consult with your healthcare provider about treatment options",
        "Consider both psychotherapy and medication evaluation",
        "Establish consistent daily routines",
        "Build and maintain social support systems",
        "Monitor symptoms closely with professional guidance"
      ];
      riskLevel = "medium";
    } else if (totalScore >= 15 && totalScore <= 19) {
      severity = "moderately-severe";
      clinicalInterpretation = "Moderately severe depression. Score indicates significant depression requiring professional treatment.";
      description = "Your responses indicate moderately severe depression symptoms that are significantly impacting your daily life and functioning.";
      recommendations = [
        "Immediate professional mental health evaluation recommended",
        "Contact a mental health provider or your physician promptly",
        "Consider comprehensive treatment including therapy and medication",
        "Ensure you have adequate support systems in place",
        "Monitor for worsening symptoms or suicidal thoughts",
        "Consider intensive outpatient treatment if needed"
      ];
      riskLevel = "high";
    } else if (totalScore >= 20 && totalScore <= 27) {
      severity = "severe";
      clinicalInterpretation = "Severe depression. Score indicates severe depression requiring immediate professional attention.";
      description = "Your responses indicate severe depression symptoms that require immediate professional attention and comprehensive treatment.";
      recommendations = [
        "Seek immediate professional help - do not delay",
        "Contact a mental health crisis line if needed: 988",
        "Consult with psychiatrist about intensive treatment options",
        "Consider inpatient or intensive outpatient treatment",
        "Ensure 24/7 support system and safety planning",
        "Contact emergency services if you feel unsafe"
      ];
      riskLevel = "high";
    }

    // Critical adjustment for suicidal ideation (Question 9 > 0)
    if (suicidalIdeation) {
      riskLevel = "high";
      recommendations.unshift("URGENT: You endorsed thoughts of death or self-harm. Please contact crisis support immediately:");
      recommendations.splice(1, 0, "• Call 988 (Suicide & Crisis Lifeline) - Available 24/7");
      recommendations.splice(2, 0, "• Text 'HELLO' to 741741 (Crisis Text Line)");
      recommendations.splice(3, 0, "• If immediate danger, call 911 or go to emergency room");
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
      case "minimal": return "text-green-700 bg-green-50 border-green-300";
      case "mild": return "text-yellow-700 bg-yellow-50 border-yellow-300";
      case "moderate": return "text-orange-700 bg-orange-50 border-orange-300";
      case "moderately-severe": return "text-red-700 bg-red-50 border-red-300";
      case "severe": return "text-red-800 bg-red-100 border-red-400";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "minimal": return <CheckCircle className="w-5 h-5" />;
      case "mild": return <Info className="w-5 h-5" />;
      case "moderate": return <AlertTriangle className="w-5 h-5" />;
      case "moderately-severe": return <AlertTriangle className="w-5 h-5" />;
      case "severe": return <AlertTriangle className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  if (isComplete && result) {
    const suicidalIdeation = answers[9] > 0;

    return (
      <Card className="w-full max-w-3xl mx-auto">
        <CardHeader className="bg-sage-50 border-b">
          <CardTitle className="text-center flex items-center justify-center gap-2 text-sage-800">
            <Heart className="w-6 h-6" />
            PHQ-9 Assessment Results
          </CardTitle>
          <p className="text-center text-sm text-sage-600">
            Based on your responses over the past 2 weeks
          </p>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {/* Score Display */}
          <div className="text-center">
            <div className="text-5xl font-bold text-sage-700 mb-2">{result.score}<span className="text-2xl text-sage-500">/27</span></div>
            <Badge className={`${getSeverityColor(result.severity)} border-2 px-4 py-2 text-base font-semibold`}>
              <div className="flex items-center gap-2">
                {getSeverityIcon(result.severity)}
                <span className="capitalize">{result.severity.replace("-", " ")} Depression</span>
              </div>
            </Badge>
          </div>

          {/* Critical Alert for Suicidal Ideation */}
          {suicidalIdeation && (
            <div className="bg-red-50 border-2 border-red-400 p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3 text-red-800 font-bold mb-4">
                <AlertTriangle className="w-7 h-7" />
                <span className="text-lg">IMMEDIATE SUPPORT NEEDED</span>
              </div>
              <p className="text-red-800 font-semibold mb-4 text-base">
                You indicated having thoughts of death or self-harm. Please reach out for help immediately - you are not alone:
              </p>
              <div className="grid md:grid-cols-3 gap-4 text-red-800">
                <div className="flex items-center gap-3 bg-white p-3 rounded border">
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">Crisis Hotline</div>
                    <div className="text-lg font-bold">988</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white p-3 rounded border">
                  <MessageSquare className="w-5 h-5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">Crisis Text</div>
                    <div className="text-sm">Text HELLO to <strong>741741</strong></div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white p-3 rounded border">
                  <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">Emergency</div>
                    <div className="text-lg font-bold">911</div>
                  </div>
                </div>
              </div>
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
                    rec.includes("URGENT") ? "bg-red-600" : rec.startsWith("•") ? "bg-red-600" : "bg-sage-600"
                  }`}></div>
                  <span className={`${
                    rec.includes("URGENT") || rec.startsWith("•") ? "text-red-800 font-semibold" : "text-gray-700"
                  } leading-relaxed`}>
                    {rec}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* High Severity Notice */}
          {(result.severity === "severe" || result.severity === "moderately-severe") && (
            <div className="bg-orange-50 border-l-4 border-orange-400 p-5 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-orange-900 mb-2">Important Clinical Notice</h4>
                  <p className="text-orange-800 leading-relaxed">
                    Your responses indicate significant depression symptoms that warrant professional evaluation and treatment. 
                    Depression is a treatable medical condition, and effective help is available. Please don't delay in seeking support.
                  </p>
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
              Find Local Resources
            </Button>
            <Button variant="outline" className="flex-1 py-3 border-sage-300 text-sage-700 hover:bg-sage-50">
              Contact Therapist
            </Button>
          </div>

          {/* Clinical Disclaimer */}
          <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
            <p className="font-semibold mb-1">Clinical Validation & Disclaimer:</p>
            <p className="mb-2">
              The PHQ-9 is a validated depression screening instrument developed by Kroenke, Spitzer & Williams (2001). 
              Validation study: <em>Journal of General Internal Medicine</em>, 16(9), 606-613.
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
  const progress = ((currentQuestion + 1) / phq9Questions.length) * 100;
  const currentQ = phq9Questions[currentQuestion];
  const hasAnswered = answers[currentQ.id] !== undefined;
  const isLastQuestion = currentQuestion === phq9Questions.length - 1;
  const isSuicideQuestion = currentQ.id === 9;

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader className="bg-sage-50 border-b">
        <CardTitle className="flex items-center gap-2 text-sage-800">
          <Heart className="w-6 h-6" />
          PHQ-9 Depression Screening Assessment
        </CardTitle>
        <div className="space-y-3 pt-2">
          <div className="flex justify-between text-sm text-sage-700 font-medium">
            <span>Question {currentQuestion + 1} of {phq9Questions.length}</span>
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
            <strong>Over the last 2 weeks,</strong> how often have you been bothered by the following problem?
          </p>
          <p className="text-sm text-blue-700 mt-2">
            Please answer honestly based on your experiences in the past two weeks.
          </p>
        </div>

        {/* Special notice for suicide question */}
        {isSuicideQuestion && (
          <div className="bg-red-50 border border-red-200 p-5 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-red-800 mb-2">Important Safety Question</h4>
                <p className="text-red-800 leading-relaxed">
                  This question addresses thoughts of self-harm or suicide. If you're having these thoughts, 
                  please know that help is available and you are not alone. Consider contacting:
                </p>
                <div className="mt-3 text-red-800 font-semibold">
                  • 988 (Suicide & Crisis Lifeline) - Available 24/7<br/>
                  • Crisis Text Line: Text HELLO to 741741
                </div>
              </div>
            </div>
          </div>
        )}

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
            {isLastQuestion ? "Calculate Results →" : "Next →"}
          </Button>
        </div>

        {/* Clinical Information */}
        <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
          <p className="font-semibold mb-1">About PHQ-9:</p>
          <p>
            The Patient Health Questionnaire-9 (PHQ-9) is a validated depression screening tool developed by 
            Drs. Kroenke, Spitzer, and Williams. Published research demonstrates its reliability and validity 
            for detecting depression symptoms in clinical and community settings.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
