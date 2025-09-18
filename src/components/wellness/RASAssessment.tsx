
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info, Heart, Users } from "lucide-react";

interface RASQuestion {
  id: number;
  text: string;
}

interface RASResult {
  score: number;
  averageScore: number;
  satisfaction: "very-low" | "low" | "moderate" | "high" | "very-high";
  description: string;
  recommendations: string[];
  clinicalInterpretation: string;
}

// Relationship Assessment Scale questions based on Hendrick (1988)
const rasQuestions: RASQuestion[] = [
  { id: 1, text: "How well does your partner meet your needs?" },
  { id: 2, text: "In general, how satisfied are you with your relationship?" },
  { id: 3, text: "How good is your relationship compared to most?" },
  { id: 4, text: "How often do you wish you hadn't gotten into this relationship?" },
  { id: 5, text: "To what extent has your relationship met your original expectations?" },
  { id: 6, text: "How much do you love your partner?" },
  { id: 7, text: "How many problems are there in your relationship?" }
];

// RAS response options (1-5 Likert scale, some reverse scored)
const scoreOptions = [
  { value: "1", label: "Not at all/Never", points: 1 },
  { value: "2", label: "A little/Rarely", points: 2 },
  { value: "3", label: "Somewhat/Sometimes", points: 3 },
  { value: "4", label: "Mostly/Often", points: 4 },
  { value: "5", label: "Completely/Always", points: 5 }
];

export default function RASAssessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<RASResult | null>(null);

  const handleAnswer = (questionId: number, points: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: points }));
  };

  const nextQuestion = () => {
    if (currentQuestion < rasQuestions.length - 1) {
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

  // RAS scoring algorithm based on Hendrick (1988)
  const calculateResult = () => {
    // Questions 4 and 7 are reverse scored
    const reverseScored = [4, 7];
    
    const totalScore = rasQuestions.reduce((sum, question) => {
      const response = answers[question.id] || 1;
      const score = reverseScored.includes(question.id) ? (6 - response) : response;
      return sum + score;
    }, 0);

    const averageScore = totalScore / rasQuestions.length;

    let satisfaction: RASResult["satisfaction"];
    let description: string;
    let clinicalInterpretation: string;
    let recommendations: string[];

    // RAS interpretation based on normative data
    if (averageScore >= 1.0 && averageScore <= 2.0) {
      satisfaction = "very-low";
      clinicalInterpretation = "Very low relationship satisfaction. Significant relationship distress is indicated.";
      description = "Your relationship satisfaction is very low, suggesting significant relationship problems that may require immediate attention.";
      recommendations = [
        "Consider couples therapy or relationship counseling immediately",
        "Assess whether the relationship is safe and healthy",
        "Consider individual therapy to explore relationship patterns",
        "Evaluate fundamental compatibility and relationship viability",
        "Seek support from trusted friends, family, or professionals",
        "Consider whether relationship continuation is in your best interest"
      ];
    } else if (averageScore > 2.0 && averageScore <= 2.5) {
      satisfaction = "low";
      clinicalInterpretation = "Low relationship satisfaction. Notable relationship difficulties are present.";
      description = "Your relationship satisfaction is low, indicating significant areas of concern that would benefit from professional attention.";
      recommendations = [
        "Strongly consider couples therapy or relationship counseling",
        "Work on communication skills and conflict resolution",
        "Address specific relationship issues systematically",
        "Consider individual therapy to understand personal needs",
        "Evaluate relationship expectations and compatibility",
        "Develop strategies for improving emotional connection"
      ];
    } else if (averageScore > 2.5 && averageScore <= 3.5) {
      satisfaction = "moderate";
      clinicalInterpretation = "Moderate relationship satisfaction. Some relationship challenges present with room for improvement.";
      description = "Your relationship satisfaction is moderate. While there are positive aspects, there are areas that could benefit from attention and improvement.";
      recommendations = [
        "Consider relationship enhancement activities or workshops",
        "Work on improving communication and emotional intimacy",
        "Address specific areas of concern proactively",
        "Practice appreciation and gratitude in the relationship",
        "Consider couples therapy for relationship enrichment",
        "Focus on shared goals and activities"
      ];
    } else if (averageScore > 3.5 && averageScore <= 4.5) {
      satisfaction = "high";
      clinicalInterpretation = "High relationship satisfaction. Generally positive relationship with minor areas for enhancement.";
      description = "Your relationship satisfaction is high, indicating a generally positive and fulfilling relationship with your partner.";
      recommendations = [
        "Continue nurturing and maintaining your positive relationship",
        "Practice ongoing appreciation and gratitude",
        "Address minor concerns before they become larger issues",
        "Consider relationship maintenance activities",
        "Share relationship strengths with your partner",
        "Continue open communication and emotional connection"
      ];
    } else {
      satisfaction = "very-high";
      clinicalInterpretation = "Very high relationship satisfaction. Excellent relationship functioning and fulfillment.";
      description = "Your relationship satisfaction is very high, indicating an exceptionally positive and fulfilling partnership.";
      recommendations = [
        "Continue the positive patterns that contribute to your satisfaction",
        "Serve as a model for other couples in your network",
        "Maintain ongoing appreciation and gratitude practices",
        "Continue investing in your relationship's growth",
        "Share your relationship strengths and successes",
        "Consider mentoring other couples when appropriate"
      ];
    }

    setResult({
      score: totalScore,
      averageScore: Math.round(averageScore * 100) / 100,
      satisfaction,
      description,
      clinicalInterpretation,
      recommendations
    });
    setIsComplete(true);
  };

  const resetAssessment = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setIsComplete(false);
    setResult(null);
  };

  const getSatisfactionColor = (satisfaction: string) => {
    switch (satisfaction) {
      case "very-high": return "text-green-700 bg-green-50 border-green-300";
      case "high": return "text-green-600 bg-green-50 border-green-200";
      case "moderate": return "text-yellow-700 bg-yellow-50 border-yellow-300";
      case "low": return "text-orange-700 bg-orange-50 border-orange-300";
      case "very-low": return "text-red-700 bg-red-50 border-red-300";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getSatisfactionIcon = (satisfaction: string) => {
    switch (satisfaction) {
      case "very-high": return <CheckCircle className="w-5 h-5" />;
      case "high": return <CheckCircle className="w-5 h-5" />;
      case "moderate": return <Info className="w-5 h-5" />;
      case "low": return <AlertTriangle className="w-5 h-5" />;
      case "very-low": return <AlertTriangle className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  if (isComplete && result) {
    return (
      <Card className="w-full max-w-3xl mx-auto">
        <CardHeader className="bg-sage-50 border-b">
          <CardTitle className="text-center flex items-center justify-center gap-2 text-sage-800">
            <Heart className="w-6 h-6" />
            RAS Assessment Results
          </CardTitle>
          <p className="text-center text-sm text-sage-600">
            Relationship Assessment Scale - Measuring relationship satisfaction
          </p>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {/* Score Display */}
          <div className="text-center">
            <div className="text-5xl font-bold text-sage-700 mb-2">{result.averageScore}<span className="text-2xl text-sage-500">/5.0</span></div>
            <Badge className={`${getSatisfactionColor(result.satisfaction)} border-2 px-4 py-2 text-base font-semibold`}>
              <div className="flex items-center gap-2">
                {getSatisfactionIcon(result.satisfaction)}
                <span className="capitalize">{result.satisfaction.replace("-", " ")} Satisfaction</span>
              </div>
            </Badge>
            <div className="mt-3">
              <Badge variant="outline" className="text-sage-700 border-sage-300 px-3 py-1">
                Total Score: {result.score}/35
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

          {/* Low Satisfaction Alert */}
          {(result.satisfaction === "low" || result.satisfaction === "very-low") && (
            <div className="bg-orange-50 border-l-4 border-orange-400 p-5 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-orange-900 mb-2">Relationship Concerns Detected</h4>
                  <p className="text-orange-800 leading-relaxed">
                    Low relationship satisfaction can impact mental health and overall well-being. 
                    Professional relationship counseling can help address these concerns and improve relationship dynamics.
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
                  <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0 bg-sage-600"></div>
                  <span className="text-gray-700 leading-relaxed">{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Relationship Health Tips */}
          <div className="bg-green-50 border border-green-300 p-5 rounded-lg">
            <div className="flex items-center gap-3 text-green-800 font-semibold mb-3">
              <Heart className="w-5 h-5" />
              <span>Healthy Relationship Practices</span>
            </div>
            <div className="grid md:grid-cols-2 gap-3 text-green-800 text-sm">
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Open Communication</div>
                <div className="text-xs">Express feelings and needs clearly</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Active Listening</div>
                <div className="text-xs">Really hear and understand your partner</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Quality Time</div>
                <div className="text-xs">Spend meaningful time together</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Appreciation</div>
                <div className="text-xs">Express gratitude and recognition</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
            <Button onClick={resetAssessment} variant="outline" className="flex-1 py-3">
              Take Assessment Again
            </Button>
            <Button className="flex-1 py-3 bg-sage-600 hover:bg-sage-700 text-white">
              Find Relationship Resources
            </Button>
            <Button variant="outline" className="flex-1 py-3 border-sage-300 text-sage-700 hover:bg-sage-50">
              Contact Couples Therapist
            </Button>
          </div>

          {/* Clinical Disclaimer */}
          <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
            <p className="font-semibold mb-1">Clinical Validation & Disclaimer:</p>
            <p className="mb-2">
              The Relationship Assessment Scale (RAS) is a validated relationship satisfaction measure developed by Hendrick (1988). 
              Validation study: <em>Journal of Social and Personal Relationships</em>, 5(1), 93-96.
            </p>
            <p>
              <strong>Important:</strong> This assessment measures relationship satisfaction and does not constitute relationship advice or therapy. 
              Results should be discussed with a qualified relationship counselor or therapist for professional guidance.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Assessment Questions Interface
  const progress = ((currentQuestion + 1) / rasQuestions.length) * 100;
  const currentQ = rasQuestions[currentQuestion];
  const hasAnswered = answers[currentQ.id] !== undefined;
  const isLastQuestion = currentQuestion === rasQuestions.length - 1;

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader className="bg-sage-50 border-b">
        <CardTitle className="flex items-center gap-2 text-sage-800">
          <Heart className="w-6 h-6" />
          Relationship Assessment Scale
        </CardTitle>
        <div className="space-y-3 pt-2">
          <div className="flex justify-between text-sm text-sage-700 font-medium">
            <span>Question {currentQuestion + 1} of {rasQuestions.length}</span>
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
            Please indicate how you feel about your current romantic relationship for each question.
          </p>
          <p className="text-sm text-blue-700 mt-2">
            Answer honestly based on your current relationship experience.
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
          <p className="font-semibold mb-1">About RAS:</p>
          <p>
            The Relationship Assessment Scale is a brief, validated measure of relationship satisfaction 
            that assesses global satisfaction across multiple dimensions of romantic relationships.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
