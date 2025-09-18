
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info, Shield, Phone, MessageSquare } from "lucide-react";

interface PCL5Question {
  id: number;
  text: string;
  category: "intrusion" | "avoidance" | "cognition" | "arousal";
}

interface PCL5Result {
  score: number;
  severity: "minimal" | "mild" | "moderate" | "severe";
  description: string;
  recommendations: string[];
  riskLevel: "low" | "medium" | "high";
  clinicalInterpretation: string;
  meetsCriteria: boolean;
}

// Official PCL-5 questions based on DSM-5 PTSD criteria
const pcl5Questions: PCL5Question[] = [
  { id: 1, text: "Repeated, disturbing, and unwanted memories of the stressful experience", category: "intrusion" },
  { id: 2, text: "Repeated, disturbing dreams of the stressful experience", category: "intrusion" },
  { id: 3, text: "Suddenly feeling or acting as if the stressful experience were actually happening again (as if you were actually back there reliving it)", category: "intrusion" },
  { id: 4, text: "Feeling very upset when something reminded you of the stressful experience", category: "intrusion" },
  { id: 5, text: "Having strong physical reactions when something reminded you of the stressful experience (for example, heart pounding, trouble breathing, sweating)", category: "intrusion" },
  { id: 6, text: "Avoiding memories, thoughts, or feelings related to the stressful experience", category: "avoidance" },
  { id: 7, text: "Avoiding external reminders of the stressful experience (for example, people, places, conversations, activities, objects, or situations)", category: "avoidance" },
  { id: 8, text: "Trouble remembering important parts of the stressful experience", category: "cognition" },
  { id: 9, text: "Having strong negative beliefs about yourself, other people, or the world (for example, having thoughts such as: I am bad, there is something seriously wrong with me, no one can be trusted, the world is completely dangerous)", category: "cognition" },
  { id: 10, text: "Blaming yourself or someone else for the stressful experience or what happened after it", category: "cognition" },
  { id: 11, text: "Having strong negative feelings such as fear, horror, anger, guilt, or shame", category: "cognition" },
  { id: 12, text: "Loss of interest in activities that you used to enjoy", category: "cognition" },
  { id: 13, text: "Feeling distant or cut off from other people", category: "cognition" },
  { id: 14, text: "Trouble experiencing positive feelings (for example, being unable to feel happiness, satisfaction, love, joy, or compassion for other people)", category: "cognition" },
  { id: 15, text: "Irritable behavior, angry outbursts, or acting aggressively", category: "arousal" },
  { id: 16, text: "Taking too many risks or doing things that could cause you harm", category: "arousal" },
  { id: 17, text: "Being \"superalert\" or watchful or on guard", category: "arousal" },
  { id: 18, text: "Feeling jumpy or easily startled", category: "arousal" },
  { id: 19, text: "Having difficulty concentrating", category: "arousal" },
  { id: 20, text: "Trouble falling or staying asleep", category: "arousal" }
];

// PCL-5 response options with validated scoring
const scoreOptions = [
  { value: "0", label: "Not at all", points: 0 },
  { value: "1", label: "A little bit", points: 1 },
  { value: "2", label: "Moderately", points: 2 },
  { value: "3", label: "Quite a bit", points: 3 },
  { value: "4", label: "Extremely", points: 4 }
];

export default function PCL5Assessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<PCL5Result | null>(null);

  const handleAnswer = (questionId: number, points: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: points }));
  };

  const nextQuestion = () => {
    if (currentQuestion < pcl5Questions.length - 1) {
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

  // PCL-5 scoring algorithm based on Bovin et al. (2016) validation study
  const calculateResult = () => {
    const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0);
    
    // Calculate symptom cluster scores for DSM-5 criteria
    const intrusionSymptoms = pcl5Questions.filter(q => q.category === "intrusion").reduce((sum, q) => sum + (answers[q.id] || 0), 0);
    const avoidanceSymptoms = pcl5Questions.filter(q => q.category === "avoidance").reduce((sum, q) => sum + (answers[q.id] || 0), 0);
    const cognitionSymptoms = pcl5Questions.filter(q => q.category === "cognition").reduce((sum, q) => sum + (answers[q.id] || 0), 0);
    const arousalSymptoms = pcl5Questions.filter(q => q.category === "arousal").reduce((sum, q) => sum + (answers[q.id] || 0), 0);

    // Check DSM-5 symptom criteria (at least moderate severity in each cluster)
    const meetsIntrusionCriteria = pcl5Questions.filter(q => q.category === "intrusion" && (answers[q.id] || 0) >= 2).length >= 1;
    const meetsAvoidanceCriteria = pcl5Questions.filter(q => q.category === "avoidance" && (answers[q.id] || 0) >= 2).length >= 1;
    const meetsCognitionCriteria = pcl5Questions.filter(q => q.category === "cognition" && (answers[q.id] || 0) >= 2).length >= 2;
    const meetsArousalCriteria = pcl5Questions.filter(q => q.category === "arousal" && (answers[q.id] || 0) >= 2).length >= 2;
    
    const meetsCriteria = meetsIntrusionCriteria && meetsAvoidanceCriteria && meetsCognitionCriteria && meetsArousalCriteria;

    let severity: PCL5Result["severity"];
    let description: string;
    let clinicalInterpretation: string;
    let recommendations: string[];
    let riskLevel: PCL5Result["riskLevel"] = "low";

    // PCL-5 severity ranges based on validation research (Bovin et al., 2016)
    if (totalScore >= 0 && totalScore <= 10) {
      severity = "minimal";
      clinicalInterpretation = "Minimal PTSD symptoms. Score suggests little to no trauma-related distress.";
      description = "Your responses indicate minimal trauma-related symptoms. This score is within the normal range.";
      recommendations = [
        "Continue maintaining healthy coping strategies",
        "Practice general stress management and self-care",
        "Stay connected with supportive relationships",
        "Monitor for any changes in symptoms",
        "Seek help if symptoms increase or interfere with daily life"
      ];
      riskLevel = "low";
    } else if (totalScore >= 11 && totalScore <= 20) {
      severity = "mild";
      clinicalInterpretation = "Mild PTSD symptoms. Score suggests some trauma-related distress that may benefit from attention.";
      description = "Your responses suggest mild trauma-related symptoms. While manageable, monitoring and coping strategies may be helpful.";
      recommendations = [
        "Consider trauma-informed therapy or counseling",
        "Practice trauma-specific coping techniques",
        "Maintain regular routines and self-care practices",
        "Build and maintain supportive relationships",
        "Monitor symptoms and seek help if they worsen",
        "Consider speaking with a mental health professional"
      ];
      riskLevel = "low";
    } else if (totalScore >= 21 && totalScore <= 40) {
      severity = "moderate";
      clinicalInterpretation = "Moderate PTSD symptoms. Score indicates significant trauma-related distress requiring professional attention.";
      description = "Your responses indicate moderate trauma-related symptoms that may be interfering with your daily functioning.";
      recommendations = [
        "Professional trauma-focused therapy is strongly recommended",
        "Consider evidence-based treatments like EMDR or trauma-focused CBT",
        "Consult with a trauma specialist or your healthcare provider",
        "Develop safety and coping plans with professional guidance",
        "Consider both therapy and medication evaluation if needed",
        "Ensure you have adequate support systems in place"
      ];
      riskLevel = "medium";
    } else if (totalScore >= 41 && totalScore <= 80) {
      severity = "severe";
      clinicalInterpretation = "Severe PTSD symptoms. Score indicates significant trauma-related distress requiring immediate professional treatment.";
      description = "Your responses indicate severe trauma-related symptoms that are likely significantly impacting your daily life and functioning.";
      recommendations = [
        "Immediate professional trauma treatment is recommended",
        "Contact a trauma specialist or mental health crisis service",
        "Consider intensive trauma-focused therapy programs",
        "Ensure safety planning and crisis support are in place",
        "Consider comprehensive treatment including therapy and medication",
        "Reach out to trauma-specific support resources immediately"
      ];
      riskLevel = "high";
    }

    // Adjust for DSM-5 criteria meeting
    if (meetsCriteria && totalScore >= 33) {
      clinicalInterpretation += " Results suggest possible PTSD diagnosis criteria may be met.";
      if (!recommendations.includes("Immediate professional trauma treatment is recommended")) {
        recommendations.unshift("IMPORTANT: Results suggest possible PTSD - professional evaluation recommended");
      }
      riskLevel = "high";
    }

    setResult({
      score: totalScore,
      severity,
      description,
      clinicalInterpretation,
      recommendations,
      riskLevel,
      meetsCriteria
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
            PCL-5 Assessment Results
          </CardTitle>
          <p className="text-center text-sm text-sage-600">
            PTSD Checklist for DSM-5 - Based on responses over the past month
          </p>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {/* Score Display */}
          <div className="text-center">
            <div className="text-5xl font-bold text-sage-700 mb-2">{result.score}<span className="text-2xl text-sage-500">/80</span></div>
            <Badge className={`${getSeverityColor(result.severity)} border-2 px-4 py-2 text-base font-semibold`}>
              <div className="flex items-center gap-2">
                {getSeverityIcon(result.severity)}
                <span className="capitalize">{result.severity} Symptoms</span>
              </div>
            </Badge>
            {result.meetsCriteria && (
              <div className="mt-3">
                <Badge className="text-red-700 bg-red-50 border-red-300 border-2 px-4 py-2 text-sm font-semibold">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  May Meet PTSD Criteria
                </Badge>
              </div>
            )}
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

          {/* Criteria Alert */}
          {result.meetsCriteria && (
            <div className="bg-yellow-50 border-2 border-yellow-400 p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3 text-yellow-800 font-bold mb-4">
                <AlertTriangle className="w-7 h-7" />
                <span className="text-lg">TRAUMA EVALUATION RECOMMENDED</span>
              </div>
              <p className="text-yellow-800 font-semibold mb-4 text-base">
                Your responses suggest you may meet criteria for PTSD. Professional trauma-focused evaluation and treatment are strongly recommended.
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

          {/* High Severity Notice */}
          {result.severity === "severe" && (
            <div className="bg-orange-50 border-l-4 border-orange-400 p-5 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-orange-900 mb-2">Important Clinical Notice</h4>
                  <p className="text-orange-800 leading-relaxed">
                    Your responses indicate significant trauma-related symptoms that warrant immediate professional evaluation. 
                    PTSD is a treatable condition, and specialized trauma therapies are highly effective. Please don't delay in seeking support.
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

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
            <Button onClick={resetAssessment} variant="outline" className="flex-1 py-3">
              Take Assessment Again
            </Button>
            <Button className="flex-1 py-3 bg-sage-600 hover:bg-sage-700 text-white">
              Find Trauma Resources
            </Button>
            <Button variant="outline" className="flex-1 py-3 border-sage-300 text-sage-700 hover:bg-sage-50">
              Contact Therapist
            </Button>
          </div>

          {/* Clinical Disclaimer */}
          <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
            <p className="font-semibold mb-1">Clinical Validation & Disclaimer:</p>
            <p className="mb-2">
              The PCL-5 is a validated PTSD assessment tool developed by Weathers et al. (2013), based on DSM-5 criteria. 
              Validation study: <em>Journal of Traumatic Stress</em>, 26(4), 489-498.
            </p>
            <p>
              <strong>Important:</strong> This screening tool is for informational purposes only and does not constitute a medical diagnosis. 
              Results should be discussed with a qualified trauma specialist or mental health professional. If you are in crisis, please seek immediate help.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Assessment Questions Interface
  const progress = ((currentQuestion + 1) / pcl5Questions.length) * 100;
  const currentQ = pcl5Questions[currentQuestion];
  const hasAnswered = answers[currentQ.id] !== undefined;
  const isLastQuestion = currentQuestion === pcl5Questions.length - 1;

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader className="bg-sage-50 border-b">
        <CardTitle className="flex items-center gap-2 text-sage-800">
          <Shield className="w-6 h-6" />
          PCL-5 PTSD Assessment
        </CardTitle>
        <div className="space-y-3 pt-2">
          <div className="flex justify-between text-sm text-sage-700 font-medium">
            <span>Question {currentQuestion + 1} of {pcl5Questions.length}</span>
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
            <strong>In the past month,</strong> how much were you bothered by the following problem?
          </p>
          <p className="text-sm text-blue-700 mt-2">
            Answer in relation to a stressful experience you may have had. Please be as honest as possible.
          </p>
        </div>

        {/* Current Question */}
        <div className="bg-white border border-gray-200 p-6 rounded-lg">
          <div className="flex items-start gap-3 mb-6">
            <Badge variant="outline" className="text-xs font-semibold border-sage-300 text-sage-700 px-2 py-1 mt-1">
              {currentQ.category.toUpperCase()}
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
          <p className="font-semibold mb-1">About PCL-5:</p>
          <p>
            The PTSD Checklist for DSM-5 (PCL-5) is a validated assessment tool that corresponds to the DSM-5 
            symptom criteria for PTSD. It measures the four symptom clusters: intrusion, avoidance, negative cognitions/mood, and arousal.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
