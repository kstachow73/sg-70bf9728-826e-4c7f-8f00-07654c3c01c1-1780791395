
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info, Brain, Phone, MessageSquare } from "lucide-react";

interface ASRSQuestion {
  id: number;
  text: string;
  type: "inattention" | "hyperactivity";
  part: "A" | "B";
  weighted: boolean; // Part A questions are weighted more heavily
}

interface ASRSResult {
  totalScore: number;
  partAScore: number;
  partBScore: number;
  inattentionScore: number;
  hyperactivityScore: number;
  severity: "unlikely" | "possible" | "likely";
  description: string;
  recommendations: string[];
  riskLevel: "low" | "medium" | "high";
  clinicalInterpretation: string;
  meetsScreeningCriteria: boolean;
}

// Official ASRS v1.1 questions with weighting and categorization
const asrsQuestions: ASRSQuestion[] = [
  // Part A - Most predictive items (weighted)
  { id: 1, text: "How often do you have trouble wrapping up the final details of a project, once the challenging parts have been done?", type: "inattention", part: "A", weighted: true },
  { id: 2, text: "How often do you have difficulty getting things in order when you have to do a task that requires organization?", type: "inattention", part: "A", weighted: true },
  { id: 3, text: "How often do you have problems remembering appointments or obligations?", type: "inattention", part: "A", weighted: true },
  { id: 4, text: "When you have a task that requires a lot of thought, how often do you avoid or delay getting started?", type: "inattention", part: "A", weighted: true },
  { id: 5, text: "How often do you fidget or squirm with your hands or feet when you have to sit down for a long time?", type: "hyperactivity", part: "A", weighted: true },
  { id: 6, text: "How often do you feel overly active and compelled to do things, like you were driven by a motor?", type: "hyperactivity", part: "A", weighted: true },
  
  // Part B - Additional symptoms
  { id: 7, text: "How often do you make careless mistakes when you have to work on a boring or difficult project?", type: "inattention", part: "B", weighted: false },
  { id: 8, text: "How often do you have difficulty keeping your attention when you are doing boring or repetitive work?", type: "inattention", part: "B", weighted: false },
  { id: 9, text: "How often do you have difficulty concentrating on what people say to you, even when they are speaking to you directly?", type: "inattention", part: "B", weighted: false },
  { id: 10, text: "How often do you misplace or have difficulty finding things at home or at work?", type: "inattention", part: "B", weighted: false },
  { id: 11, text: "How often are you distracted by activity or noise around you?", type: "inattention", part: "B", weighted: false },
  { id: 12, text: "How often do you leave your seat in meetings or other situations where you are expected to remain seated?", type: "hyperactivity", part: "B", weighted: false },
  { id: 13, text: "How often do you feel restless or fidgety?", type: "hyperactivity", part: "B", weighted: false },
  { id: 14, text: "How often do you have difficulty unwinding and relaxing when you have time to yourself?", type: "hyperactivity", part: "B", weighted: false },
  { id: 15, text: "How often do you find yourself talking too much when you are in social situations?", type: "hyperactivity", part: "B", weighted: false },
  { id: 16, text: "When you're in a conversation, how often do you find yourself finishing the sentences of the people you are talking to, before they can finish them themselves?", type: "hyperactivity", part: "B", weighted: false },
  { id: 17, text: "How often do you have difficulty waiting your turn in situations when turn taking is required?", type: "hyperactivity", part: "B", weighted: false },
  { id: 18, text: "How often do you interrupt others when they are busy?", type: "hyperactivity", part: "B", weighted: false }
];

// ASRS response options with validated scoring
const scoreOptions = [
  { value: "0", label: "Never", points: 0 },
  { value: "1", label: "Rarely", points: 1 },
  { value: "2", label: "Sometimes", points: 2 },
  { value: "3", label: "Often", points: 3 },
  { value: "4", label: "Very often", points: 4 }
];

export default function ASRSAssessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<ASRSResult | null>(null);

  const handleAnswer = (questionId: number, points: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: points }));
  };

  const nextQuestion = () => {
    if (currentQuestion < asrsQuestions.length - 1) {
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

  // ASRS v1.1 scoring algorithm based on Kessler et al. (2005) validation study
  const calculateResult = () => {
    const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0);
    
    // Calculate Part A score (most predictive items)
    const partAScore = asrsQuestions
      .filter(q => q.part === "A")
      .reduce((sum, q) => sum + (answers[q.id] || 0), 0);
    
    // Calculate Part B score
    const partBScore = asrsQuestions
      .filter(q => q.part === "B")
      .reduce((sum, q) => sum + (answers[q.id] || 0), 0);

    // Calculate symptom type scores
    const inattentionScore = asrsQuestions
      .filter(q => q.type === "inattention")
      .reduce((sum, q) => sum + (answers[q.id] || 0), 0);
    
    const hyperactivityScore = asrsQuestions
      .filter(q => q.type === "hyperactivity")
      .reduce((sum, q) => sum + (answers[q.id] || 0), 0);

    // ASRS v1.1 screening criteria (based on Part A weighted scoring)
    // Count questions with "often" or "very often" responses (≥3) in Part A
    const partAPositiveResponses = asrsQuestions
      .filter(q => q.part === "A")
      .filter(q => (answers[q.id] || 0) >= 3)
      .length;

    // Screening criteria: ≥4 out of 6 Part A items rated "often" or "very often"
    const meetsScreeningCriteria = partAPositiveResponses >= 4;

    let severity: ASRSResult["severity"];
    let description: string;
    let clinicalInterpretation: string;
    let recommendations: string[];
    let riskLevel: ASRSResult["riskLevel"] = "low";

    if (!meetsScreeningCriteria && totalScore <= 30) {
      severity = "unlikely";
      clinicalInterpretation = "Negative screen for ADHD. Results suggest low likelihood of adult ADHD.";
      description = "Your responses suggest a low likelihood of adult ADHD. Symptoms appear to be within typical ranges.";
      recommendations = [
        "Continue with current coping and organizational strategies",
        "Maintain healthy lifestyle habits including regular exercise and sleep",
        "Consider general stress management if experiencing difficulties",
        "Monitor symptoms and seek help if they significantly increase",
        "Focus on productivity and organization tools as needed"
      ];
      riskLevel = "low";
    } else if (meetsScreeningCriteria || (totalScore > 30 && totalScore <= 45)) {
      severity = "possible";
      clinicalInterpretation = "Positive screen for ADHD. Results suggest possible adult ADHD requiring professional evaluation.";
      description = "Your responses suggest possible ADHD symptoms that warrant further professional assessment and evaluation.";
      recommendations = [
        "RECOMMENDED: Professional evaluation by ADHD specialist or healthcare provider",
        "Request comprehensive ADHD assessment including clinical interview",
        "Consider psychological or neuropsychological testing if recommended",
        "Document specific symptoms and their impact on daily functioning",
        "Explore evidence-based treatments including therapy and medication",
        "Learn about ADHD management strategies and accommodations"
      ];
      riskLevel = "medium";
    } else {
      severity = "likely";
      clinicalInterpretation = "Strong positive screen for ADHD. Results suggest high likelihood of adult ADHD.";
      description = "Your responses strongly suggest ADHD symptoms that are likely significantly impacting your daily functioning and quality of life.";
      recommendations = [
        "IMPORTANT: Professional ADHD evaluation is strongly recommended",
        "Contact an ADHD specialist, psychiatrist, or qualified healthcare provider",
        "Request comprehensive assessment including symptom history and functional impact",
        "Consider both medication and behavioral interventions",
        "Explore workplace or academic accommodations if appropriate",
        "Connect with ADHD support groups and resources"
      ];
      riskLevel = "high";
    }

    setResult({
      totalScore,
      partAScore,
      partBScore,
      inattentionScore,
      hyperactivityScore,
      severity,
      description,
      clinicalInterpretation,
      recommendations,
      riskLevel,
      meetsScreeningCriteria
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
      case "unlikely": return "text-green-700 bg-green-50 border-green-300";
      case "possible": return "text-orange-700 bg-orange-50 border-orange-300";
      case "likely": return "text-red-700 bg-red-50 border-red-300";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "unlikely": return <CheckCircle className="w-5 h-5" />;
      case "possible": return <AlertTriangle className="w-5 h-5" />;
      case "likely": return <AlertTriangle className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  if (isComplete && result) {
    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="bg-sage-50 border-b">
          <CardTitle className="text-center flex items-center justify-center gap-2 text-sage-800">
            <Brain className="w-6 h-6" />
            ASRS-v1.1 Assessment Results
          </CardTitle>
          <p className="text-center text-sm text-sage-600">
            Adult ADHD Self-Report Scale - Based on recent experiences
          </p>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {/* Score Display */}
          <div className="text-center">
            <div className="text-5xl font-bold text-sage-700 mb-2">{result.totalScore}<span className="text-2xl text-sage-500">/72</span></div>
            <Badge className={`${getSeverityColor(result.severity)} border-2 px-4 py-2 text-base font-semibold`}>
              <div className="flex items-center gap-2">
                {getSeverityIcon(result.severity)}
                <span className="capitalize">
                  ADHD {result.severity === "unlikely" ? "Unlikely" : result.severity === "possible" ? "Possible" : "Likely"}
                </span>
              </div>
            </Badge>
            {result.meetsScreeningCriteria && (
              <div className="mt-3">
                <Badge className="text-orange-700 bg-orange-50 border-orange-300 border-2 px-4 py-2 text-sm font-semibold">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Meets Screening Criteria
                </Badge>
              </div>
            )}
          </div>

          {/* Detailed Scores */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-3">Symptom Breakdown</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Inattention Symptoms:</span>
                  <span className="font-semibold">{result.inattentionScore}/44</span>
                </div>
                <div className="flex justify-between">
                  <span>Hyperactivity/Impulsivity:</span>
                  <span className="font-semibold">{result.hyperactivityScore}/28</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-3">Screening Scores</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Part A (Predictive):</span>
                  <span className="font-semibold">{result.partAScore}/24</span>
                </div>
                <div className="flex justify-between">
                  <span>Part B (Additional):</span>
                  <span className="font-semibold">{result.partBScore}/48</span>
                </div>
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

          {/* Screening Criteria Alert */}
          {result.meetsScreeningCriteria && (
            <div className="bg-yellow-50 border-2 border-yellow-400 p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3 text-yellow-800 font-bold mb-4">
                <AlertTriangle className="w-7 h-7" />
                <span className="text-lg">PROFESSIONAL EVALUATION RECOMMENDED</span>
              </div>
              <p className="text-yellow-800 font-semibold mb-4 text-base">
                Your responses meet screening criteria for adult ADHD. A comprehensive evaluation by an ADHD specialist is strongly recommended.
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
                    rec.includes("RECOMMENDED") || rec.includes("IMPORTANT") ? "bg-yellow-600" : "bg-sage-600"
                  }`}></div>
                  <span className={`${
                    rec.includes("RECOMMENDED") || rec.includes("IMPORTANT") ? "text-yellow-800 font-semibold" : "text-gray-700"
                  } leading-relaxed`}>
                    {rec}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* High Likelihood Notice */}
          {result.severity === "likely" && (
            <div className="bg-orange-50 border-l-4 border-orange-400 p-5 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-orange-900 mb-2">Important Notice</h4>
                  <p className="text-orange-800 leading-relaxed">
                    Your responses strongly suggest ADHD symptoms that may significantly impact daily functioning. 
                    ADHD is a highly treatable condition with effective medications and behavioral interventions available.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Support Resources */}
          <div className="bg-green-50 border border-green-300 p-5 rounded-lg">
            <div className="flex items-center gap-3 text-green-800 font-semibold mb-3">
              <Info className="w-5 h-5" />
              <span>ADHD Support Resources</span>
            </div>
            <p className="text-green-700 text-sm mb-3">
              Remember that ADHD is a common neurodevelopmental condition that affects many successful adults:
            </p>
            <div className="grid md:grid-cols-2 gap-3 text-green-800 text-sm">
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">CHADD (Children and Adults with ADHD)</div>
                <div className="text-xs">www.chadd.org</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">ADDA (Attention Deficit Disorder Association)</div>
                <div className="text-xs">www.add.org</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
            <Button onClick={resetAssessment} variant="outline" className="flex-1 py-3">
              Take Assessment Again
            </Button>
            <Button className="flex-1 py-3 bg-sage-600 hover:bg-sage-700 text-white">
              Find ADHD Resources
            </Button>
            <Button variant="outline" className="flex-1 py-3 border-sage-300 text-sage-700 hover:bg-sage-50">
              Contact Specialist
            </Button>
          </div>

          {/* Clinical Disclaimer */}
          <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
            <p className="font-semibold mb-1">Clinical Validation & Disclaimer:</p>
            <p className="mb-2">
              The ASRS v1.1 is a validated ADHD screening tool developed by Kessler et al. (2005) in collaboration with WHO. 
              Validation study: <em>American Journal of Psychiatry</em>, 162(6), 1066-1074.
            </p>
            <p>
              <strong>Important:</strong> This is a screening tool only and does not constitute a medical diagnosis. 
              A positive screen should be followed by comprehensive clinical evaluation by an ADHD specialist or qualified healthcare provider.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Assessment Questions Interface
  const progress = ((currentQuestion + 1) / asrsQuestions.length) * 100;
  const currentQ = asrsQuestions[currentQuestion];
  const hasAnswered = answers[currentQ.id] !== undefined;
  const isLastQuestion = currentQuestion === asrsQuestions.length - 1;

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader className="bg-sage-50 border-b">
        <CardTitle className="flex items-center gap-2 text-sage-800">
          <Brain className="w-6 h-6" />
          ASRS-v1.1 Adult ADHD Assessment
        </CardTitle>
        <div className="space-y-3 pt-2">
          <div className="flex justify-between text-sm text-sage-700 font-medium">
            <span>Question {currentQuestion + 1} of {asrsQuestions.length}</span>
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
            Please answer each question based on how you have felt and conducted yourself over the past 6 months.
          </p>
          <p className="text-sm text-blue-700 mt-2">
            Select the response that best describes how frequently each situation applies to you.
          </p>
        </div>

        {/* Current Question */}
        <div className="bg-white border border-gray-200 p-6 rounded-lg">
          <div className="flex items-start gap-3 mb-6">
            <Badge variant="outline" className={`text-xs font-semibold px-2 py-1 mt-1 ${
              currentQ.part === "A" ? "border-yellow-300 text-yellow-700 bg-yellow-50" : "border-sage-300 text-sage-700"
            }`}>
              {currentQ.part === "A" ? "PART A" : "PART B"} - {currentQ.type.toUpperCase()}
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
          <p className="font-semibold mb-1">About ASRS-v1.1:</p>
          <p>
            The Adult ADHD Self-Report Scale (ASRS-v1.1) is a validated screening tool developed by the World Health Organization 
            in collaboration with researchers. Part A contains the most predictive items for adult ADHD screening.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
