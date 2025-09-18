
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info, Shield, Phone, MessageSquare } from "lucide-react";

interface GAD7Question {
  id: number;
  text: string;
}

interface GAD7Result {
  score: number;
  severity: "minimal" | "mild" | "moderate" | "severe";
  description: string;
  recommendations: string[];
  riskLevel: "low" | "medium" | "high";
  clinicalInterpretation: string;
}

// Official GAD-7 questions as published in Spitzer et al. (2006)
const gad7Questions: GAD7Question[] = [
  { id: 1, text: "Feeling nervous, anxious, or on edge" },
  { id: 2, text: "Not being able to stop or control worrying" },
  { id: 3, text: "Worrying too much about different things" },
  { id: 4, text: "Trouble relaxing" },
  { id: 5, text: "Being so restless that it's hard to sit still" },
  { id: 6, text: "Becoming easily annoyed or irritable" },
  { id: 7, text: "Feeling afraid as if something awful might happen" }
];

// Official GAD-7 response options with validated scoring
const scoreOptions = [
  { value: "0", label: "Not at all", points: 0 },
  { value: "1", label: "Several days", points: 1 },
  { value: "2", label: "More than half the days", points: 2 },
  { value: "3", label: "Nearly every day", points: 3 }
];

export default function GAD7Assessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<GAD7Result | null>(null);

  const handleAnswer = (questionId: number, points: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: points }));
  };

  const nextQuestion = () => {
    if (currentQuestion < gad7Questions.length - 1) {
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

  // GAD-7 scoring algorithm based on Spitzer et al. (2006) validation study
  const calculateResult = () => {
    const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0);
    
    let severity: GAD7Result["severity"];
    let description: string;
    let clinicalInterpretation: string;
    let recommendations: string[];
    let riskLevel: GAD7Result["riskLevel"] = "low";

    // Official GAD-7 severity ranges from validation research
    if (totalScore >= 0 && totalScore <= 4) {
      severity = "minimal";
      clinicalInterpretation = "Minimal anxiety. Score suggests little to no anxiety symptoms.";
      description = "Your responses indicate minimal anxiety symptoms. This score is within the normal range for most people.";
      recommendations = [
        "Continue maintaining healthy stress management practices",
        "Regular physical activity and relaxation techniques",
        "Maintain good sleep hygiene and balanced nutrition",
        "Practice mindfulness or meditation when stressed",
        "Monitor anxiety levels during stressful periods"
      ];
      riskLevel = "low";
    } else if (totalScore >= 5 && totalScore <= 9) {
      severity = "mild";
      clinicalInterpretation = "Mild anxiety. Score suggests mild anxiety symptoms that may benefit from attention.";
      description = "Your responses suggest mild anxiety symptoms. While manageable, implementing anxiety reduction strategies may be helpful.";
      recommendations = [
        "Consider learning anxiety management techniques",
        "Practice regular relaxation and breathing exercises",
        "Maintain consistent daily routines and self-care",
        "Consider speaking with a mental health professional",
        "Monitor symptoms and seek help if they worsen",
        "Reduce caffeine and practice good sleep habits"
      ];
      riskLevel = "low";
    } else if (totalScore >= 10 && totalScore <= 14) {
      severity = "moderate";
      clinicalInterpretation = "Moderate anxiety. Score indicates moderate anxiety that typically benefits from professional treatment.";
      description = "Your responses indicate moderate anxiety symptoms that may be interfering with your daily functioning and well-being.";
      recommendations = [
        "Professional counseling or therapy is recommended",
        "Consider cognitive-behavioral therapy (CBT) for anxiety",
        "Consult with your healthcare provider about treatment options",
        "Learn and practice anxiety management techniques daily",
        "Consider both therapy and medication evaluation",
        "Build strong support systems and stress reduction practices"
      ];
      riskLevel = "medium";
    } else if (totalScore >= 15 && totalScore <= 21) {
      severity = "severe";
      clinicalInterpretation = "Severe anxiety. Score indicates significant anxiety requiring professional treatment.";
      description = "Your responses indicate severe anxiety symptoms that are likely significantly impacting your daily life and functioning.";
      recommendations = [
        "Immediate professional mental health evaluation recommended",
        "Contact a mental health provider or your physician promptly",
        "Consider comprehensive treatment including therapy and medication",
        "Learn crisis management techniques for severe anxiety",
        "Ensure you have adequate support systems in place",
        "Consider intensive outpatient treatment if needed"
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
      case "minimal": return "text-green-700 bg-green-50 border-green-300";
      case "mild": return "text-yellow-700 bg-yellow-50 border-yellow-300";
      case "moderate": return "text-orange-700 bg-orange-50 border-orange-300";
      case "severe": return "text-red-700 bg-red-50 border-red-300";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "minimal": return <CheckCircle className="w-5 h-5" />;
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
            <Shield className="w-6 h-6" />
            GAD-7 Assessment Results
          </CardTitle>
          <p className="text-center text-sm text-sage-600">
            Based on your responses over the past 2 weeks
          </p>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {/* Score Display */}
          <div className="text-center">
            <div className="text-5xl font-bold text-sage-700 mb-2">{result.score}<span className="text-2xl text-sage-500">/21</span></div>
            <Badge className={`${getSeverityColor(result.severity)} border-2 px-4 py-2 text-base font-semibold`}>
              <div className="flex items-center gap-2">
                {getSeverityIcon(result.severity)}
                <span className="capitalize">{result.severity} Anxiety</span>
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

          {/* Recommendations */}
          <div className="bg-white border border-gray-200 p-5 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-4">Recommended Next Steps:</h3>
            <ul className="space-y-3">
              {result.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0 bg-sage-600"></div>
                  <span className="text-gray-700 leading-relaxed">{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* High Severity Notice */}
          {result.severity === "severe" && (
            <div className="bg-orange-50 border-l-4 border-orange-400 p-5 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-orange-900 mb-2">Important Clinical Notice</h4>
                  <p className="text-orange-800 leading-relaxed">
                    Your responses indicate significant anxiety symptoms that warrant professional evaluation and treatment. 
                    Anxiety disorders are treatable conditions, and effective help is available. Please don't delay in seeking support.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Crisis Resources */}
          {result.riskLevel === "high" && (
            <div className="bg-red-50 border-2 border-red-300 p-6 rounded-lg">
              <div className="flex items-center gap-3 text-red-800 font-bold mb-4">
                <Phone className="w-6 h-6" />
                <span className="text-lg">Crisis Support Available</span>
              </div>
              <p className="text-red-800 font-medium mb-4">
                If you're experiencing severe anxiety or panic attacks, remember that help is available:
              </p>
              <div className="grid md:grid-cols-2 gap-4 text-red-800">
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
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
            <Button onClick={resetAssessment} variant="outline" className="flex-1 py-3">
              Take Assessment Again
            </Button>
            <Button className="flex-1 py-3 bg-sage-600 hover:bg-sage-700 text-white">
              Find Anxiety Resources
            </Button>
            <Button variant="outline" className="flex-1 py-3 border-sage-300 text-sage-700 hover:bg-sage-50">
              Contact Therapist
            </Button>
          </div>

          {/* Clinical Disclaimer */}
          <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
            <p className="font-semibold mb-1">Clinical Validation & Disclaimer:</p>
            <p className="mb-2">
              The GAD-7 is a validated anxiety screening instrument developed by Spitzer et al. (2006). 
              Validation study: <em>Archives of Internal Medicine</em>, 166(10), 1092-1097.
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
  const progress = ((currentQuestion + 1) / gad7Questions.length) * 100;
  const currentQ = gad7Questions[currentQuestion];
  const hasAnswered = answers[currentQ.id] !== undefined;
  const isLastQuestion = currentQuestion === gad7Questions.length - 1;

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader className="bg-sage-50 border-b">
        <CardTitle className="flex items-center gap-2 text-sage-800">
          <Shield className="w-6 h-6" />
          GAD-7 Anxiety Screening Assessment
        </CardTitle>
        <div className="space-y-3 pt-2">
          <div className="flex justify-between text-sm text-sage-700 font-medium">
            <span>Question {currentQuestion + 1} of {gad7Questions.length}</span>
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
          <p className="font-semibold mb-1">About GAD-7:</p>
          <p>
            The Generalized Anxiety Disorder-7 (GAD-7) is a validated anxiety screening tool developed by 
            Drs. Spitzer, Kroenke, Williams, and Löwe. Published research demonstrates its reliability and validity 
            for detecting anxiety symptoms in clinical and community settings.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
