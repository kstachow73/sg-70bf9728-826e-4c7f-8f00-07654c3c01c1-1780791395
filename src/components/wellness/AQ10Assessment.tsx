
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info, Brain, Phone, MessageSquare } from "lucide-react";

interface AQ10Question {
  id: number;
  text: string;
  domain: "social" | "communication" | "details" | "switching" | "imagination";
}

interface AQ10Result {
  score: number;
  severity: "unlikely" | "possible" | "likely";
  description: string;
  recommendations: string[];
  riskLevel: "low" | "medium" | "high";
  clinicalInterpretation: string;
  meetsScreeningThreshold: boolean;
}

// Official AQ-10 questions based on Allison et al. (2012) validation
const aq10Questions: AQ10Question[] = [
  { id: 1, text: "I often notice small sounds when others do not", domain: "details" },
  { id: 2, text: "I usually concentrate more on the whole picture, rather than the small details", domain: "details" },
  { id: 3, text: "I find it easy to do more than one thing at once", domain: "switching" },
  { id: 4, text: "If there is an interruption, I can switch back to what I was doing very quickly", domain: "switching" },
  { id: 5, text: "I find it easy to 'read between the lines' when someone is talking to me", domain: "communication" },
  { id: 6, text: "I know how to tell if someone listening to me is getting bored", domain: "social" },
  { id: 7, text: "When I'm reading a story I find it difficult to work out the characters' intentions", domain: "imagination" },
  { id: 8, text: "I like to collect information about categories of things (e.g. types of car, types of bird, types of train, types of plant etc)", domain: "details" },
  { id: 9, text: "I find it easy to work out what someone is thinking or feeling just by looking at their face", domain: "social" },
  { id: 10, text: "I find it difficult to work out people's intentions", domain: "social" }
];

// AQ-10 response options (agree/disagree format)
const scoreOptions = [
  { value: "0", label: "Definitely agree", points: 0 },
  { value: "1", label: "Slightly agree", points: 0 },
  { value: "2", label: "Slightly disagree", points: 0 },
  { value: "3", label: "Definitely disagree", points: 0 }
];

// Scoring is more complex - some questions are reverse scored
const getQuestionScore = (questionId: number, responseValue: number): number => {
  // Questions 2, 3, 4, 5, 6, 9 are reverse scored (agree = 0, disagree = 1)
  const reverseScored = [2, 3, 4, 5, 6, 9];
  
  if (reverseScored.includes(questionId)) {
    // For reverse scored: definitely/slightly disagree = 1 point
    return responseValue >= 2 ? 1 : 0;
  } else {
    // For normal scored: definitely/slightly agree = 1 point
    return responseValue <= 1 ? 1 : 0;
  }
};

export default function AQ10Assessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<AQ10Result | null>(null);

  const handleAnswer = (questionId: number, responseValue: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: responseValue }));
  };

  const nextQuestion = () => {
    if (currentQuestion < aq10Questions.length - 1) {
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

  // AQ-10 scoring algorithm based on Allison et al. (2012) validation study
  const calculateResult = () => {
    // Calculate total score using proper scoring rules
    const totalScore = aq10Questions.reduce((sum, question) => {
      const response = answers[question.id];
      if (response !== undefined) {
        return sum + getQuestionScore(question.id, response);
      }
      return sum;
    }, 0);

    // AQ-10 threshold: ≥6 suggests possible autism spectrum condition
    const meetsScreeningThreshold = totalScore >= 6;

    let severity: AQ10Result["severity"];
    let description: string;
    let clinicalInterpretation: string;
    let recommendations: string[];
    let riskLevel: AQ10Result["riskLevel"] = "low";

    if (totalScore >= 0 && totalScore <= 3) {
      severity = "unlikely";
      clinicalInterpretation = "Negative screen for autism spectrum traits. Low likelihood of autism spectrum condition.";
      description = "Your responses suggest a low likelihood of autism spectrum traits. This is within the typical range for neurotypical individuals.";
      recommendations = [
        "Continue with current social and communication strategies",
        "Focus on strengths in flexibility and social intuition",
        "Consider general social skills development if desired",
        "Monitor for any changes in social or communication patterns",
        "Celebrate your neurotypical communication style"
      ];
      riskLevel = "low";
    } else if (totalScore >= 4 && totalScore <= 5) {
      severity = "possible";
      clinicalInterpretation = "Borderline screen for autism spectrum traits. Some characteristics present but below clinical threshold.";
      description = "Your responses suggest some autism spectrum traits, but not at a level that typically warrants clinical concern.";
      recommendations = [
        "Consider self-reflection on social and communication patterns",
        "Explore resources about neurodiversity and different thinking styles",
        "Focus on personal strengths and preferred communication methods",
        "Consider professional consultation if traits cause significant difficulties",
        "Connect with neurodiversity communities if interested",
        "Monitor symptoms and seek evaluation if they increase or cause distress"
      ];
      riskLevel = "low";
    } else if (totalScore >= 6 && totalScore <= 10) {
      severity = "likely";
      clinicalInterpretation = "Positive screen for autism spectrum traits. Results suggest possible autism spectrum condition requiring professional evaluation.";
      description = "Your responses suggest autism spectrum traits that may warrant further professional assessment and evaluation.";
      recommendations = [
        "RECOMMENDED: Professional evaluation by autism specialist or qualified clinician",
        "Request comprehensive autism assessment including developmental history",
        "Consider consulting with psychologist experienced in adult autism diagnosis",
        "Document specific traits and their impact on daily functioning",
        "Explore autism support resources and communities",
        "Learn about autism strengths and potential accommodations",
        "Consider whether traits cause significant distress or functional impairment"
      ];
      riskLevel = totalScore >= 8 ? "high" : "medium";
    }

    setResult({
      score: totalScore,
      severity,
      description,
      clinicalInterpretation,
      recommendations,
      riskLevel,
      meetsScreeningThreshold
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
      case "possible": return "text-yellow-700 bg-yellow-50 border-yellow-300";
      case "likely": return "text-orange-700 bg-orange-50 border-orange-300";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "unlikely": return <CheckCircle className="w-5 h-5" />;
      case "possible": return <Info className="w-5 h-5" />;
      case "likely": return <AlertTriangle className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  if (isComplete && result) {
    return (
      <Card className="w-full max-w-3xl mx-auto">
        <CardHeader className="bg-sage-50 border-b">
          <CardTitle className="text-center flex items-center justify-center gap-2 text-sage-800">
            <Brain className="w-6 h-6" />
            AQ-10 Assessment Results
          </CardTitle>
          <p className="text-center text-sm text-sage-600">
            Autism Spectrum Quotient (Brief) - Screening Tool
          </p>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {/* Score Display */}
          <div className="text-center">
            <div className="text-5xl font-bold text-sage-700 mb-2">{result.score}<span className="text-2xl text-sage-500">/10</span></div>
            <Badge className={`${getSeverityColor(result.severity)} border-2 px-4 py-2 text-base font-semibold`}>
              <div className="flex items-center gap-2">
                {getSeverityIcon(result.severity)}
                <span className="capitalize">
                  Autism Spectrum Traits {result.severity === "unlikely" ? "Unlikely" : result.severity === "possible" ? "Possible" : "Likely"}
                </span>
              </div>
            </Badge>
            {result.meetsScreeningThreshold && (
              <div className="mt-3">
                <Badge className="text-orange-700 bg-orange-50 border-orange-300 border-2 px-4 py-2 text-sm font-semibold">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Meets Screening Threshold (≥6)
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

          {/* Screening Threshold Alert */}
          {result.meetsScreeningThreshold && (
            <div className="bg-yellow-50 border-2 border-yellow-400 p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3 text-yellow-800 font-bold mb-4">
                <AlertTriangle className="w-7 h-7" />
                <span className="text-lg">PROFESSIONAL EVALUATION RECOMMENDED</span>
              </div>
              <p className="text-yellow-800 font-semibold mb-4 text-base">
                Your responses meet the screening threshold for autism spectrum traits. A comprehensive evaluation by an autism specialist is recommended for further assessment.
              </p>
            </div>
          )}

          {/* Important Context About Autism */}
          <div className="bg-purple-50 border border-purple-200 p-5 rounded-lg">
            <h3 className="font-semibold text-purple-900 mb-2 flex items-center gap-2">
              <Info className="w-5 h-5" />
              Important Context
            </h3>
            <p className="text-purple-800 text-sm leading-relaxed">
              <strong>Neurodiversity Perspective:</strong> Autism is a neurological difference, not a disorder to be "cured." 
              Many autistic individuals lead fulfilling lives and contribute valuable perspectives to society. 
              Assessment can help with self-understanding, accessing support, and identifying personal strengths.
            </p>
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

          {/* High Likelihood Notice */}
          {result.severity === "likely" && result.score >= 8 && (
            <div className="bg-orange-50 border-l-4 border-orange-400 p-5 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-orange-900 mb-2">Strong Indication</h4>
                  <p className="text-orange-800 leading-relaxed">
                    Your responses strongly suggest autism spectrum traits. Professional evaluation can provide 
                    clarity, help you understand your unique neurological profile, and connect you with appropriate 
                    support resources if desired.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Support Resources */}
          <div className="bg-green-50 border border-green-300 p-5 rounded-lg">
            <div className="flex items-center gap-3 text-green-800 font-semibold mb-3">
              <Info className="w-5 h-5" />
              <span>Autism Support Resources</span>
            </div>
            <p className="text-green-700 text-sm mb-3">
              Resources for understanding autism and neurodiversity:
            </p>
            <div className="grid md:grid-cols-2 gap-3 text-green-800 text-sm">
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Autistic Self Advocacy Network</div>
                <div className="text-xs">autisticadvocacy.org</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Autism Society</div>
                <div className="text-xs">autism-society.org</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
            <Button onClick={resetAssessment} variant="outline" className="flex-1 py-3">
              Take Assessment Again
            </Button>
            <Button className="flex-1 py-3 bg-sage-600 hover:bg-sage-700 text-white">
              Find Autism Resources
            </Button>
            <Button variant="outline" className="flex-1 py-3 border-sage-300 text-sage-700 hover:bg-sage-50">
              Contact Specialist
            </Button>
          </div>

          {/* Clinical Disclaimer */}
          <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
            <p className="font-semibold mb-1">Clinical Validation & Disclaimer:</p>
            <p className="mb-2">
              The AQ-10 is a validated autism screening tool developed by Allison et al. (2012). 
              Validation study: <em>Journal of Autism and Developmental Disorders</em>, 42(10), 2135-2141. Sensitivity: 88%, Specificity: 91%.
            </p>
            <p>
              <strong>Important:</strong> This is a screening tool only and does not constitute a medical diagnosis. 
              Results should be discussed with a qualified autism specialist or mental health professional experienced in adult autism assessment.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Assessment Questions Interface
  const progress = ((currentQuestion + 1) / aq10Questions.length) * 100;
  const currentQ = aq10Questions[currentQuestion];
  const hasAnswered = answers[currentQ.id] !== undefined;
  const isLastQuestion = currentQuestion === aq10Questions.length - 1;

  // Check if this is a reverse scored question for display purposes
  const reverseScored = [2, 3, 4, 5, 6, 9];
  const isReverseScored = reverseScored.includes(currentQ.id);

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader className="bg-sage-50 border-b">
        <CardTitle className="flex items-center gap-2 text-sage-800">
          <Brain className="w-6 h-6" />
          AQ-10 Autism Spectrum Assessment
        </CardTitle>
        <div className="space-y-3 pt-2">
          <div className="flex justify-between text-sm text-sage-700 font-medium">
            <span>Question {currentQuestion + 1} of {aq10Questions.length}</span>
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
            Please read each statement carefully and select how much you agree or disagree with it.
          </p>
          <p className="text-sm text-blue-700 mt-2">
            Answer based on how you generally are, not how you feel right now. There are no right or wrong answers.
          </p>
        </div>

        {/* Current Question */}
        <div className="bg-white border border-gray-200 p-6 rounded-lg">
          <div className="flex items-start gap-3 mb-6">
            <Badge variant="outline" className="text-xs font-semibold border-sage-300 text-sage-700 px-2 py-1 mt-1">
              {currentQ.domain.toUpperCase()}
            </Badge>
            <h3 className="text-xl font-semibold text-gray-900 leading-relaxed flex-1">{currentQ.text}</h3>
          </div>
          
          {isReverseScored && (
            <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded text-sm text-yellow-800">
              <Info className="w-4 h-4 inline mr-2" />
              This question uses reverse scoring in the assessment.
            </div>
          )}
          
          <RadioGroup
            value={answers[currentQ.id]?.toString() || ""}
            onValueChange={(value) => handleAnswer(currentQ.id, parseInt(value))}
            className="space-y-3"
          >
            {scoreOptions.map((option, index) => (
              <div key={option.value} className="flex items-center space-x-4 p-4 rounded-lg hover:bg-sage-50 border-2 border-transparent hover:border-sage-200 transition-all duration-200">
                <RadioGroupItem 
                  value={index.toString()} 
                  id={`q${currentQ.id}-${index}`} 
                  className="text-sage-600"
                />
                <Label htmlFor={`q${currentQ.id}-${index}`} className="flex-1 cursor-pointer">
                  <span className="text-base font-medium">{option.label}</span>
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
          <p className="font-semibold mb-1">About AQ-10:</p>
          <p>
            The Autism Spectrum Quotient-10 (AQ-10) is a validated brief screening tool for autism spectrum conditions in adults. 
            It measures traits across five domains: social skills, communication, attention to detail, attention switching, and imagination.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
