
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info, Users, Heart } from "lucide-react";

interface MSPSSQuestion {
  id: number;
  text: string;
  subscale: "family" | "friends" | "significant_other";
}

interface MSPSSResult {
  totalScore: number;
  familyScore: number;
  friendsScore: number;
  significantOtherScore: number;
  overallSupport: "low" | "moderate" | "high";
  familySupportLevel: string;
  friendsSupportLevel: string;
  significantOtherSupportLevel: string;
  description: string;
  recommendations: string[];
  clinicalInterpretation: string;
}

// Official MSPSS questions based on Zimet et al. (1988)
const mspssQuestions: MSPSSQuestion[] = [
  { id: 1, text: "There is a special person who is around when I am in need", subscale: "significant_other" },
  { id: 2, text: "There is a special person with whom I can share my joys and sorrows", subscale: "significant_other" },
  { id: 3, text: "My family really tries to help me", subscale: "family" },
  { id: 4, text: "I get the emotional help and support I need from my family", subscale: "family" },
  { id: 5, text: "I have a special person who is a real source of comfort to me", subscale: "significant_other" },
  { id: 6, text: "My friends really try to help me", subscale: "friends" },
  { id: 7, text: "I can count on my friends when things go wrong", subscale: "friends" },
  { id: 8, text: "I can talk about my problems with my family", subscale: "family" },
  { id: 9, text: "I have friends with whom I can share my joys and sorrows", subscale: "friends" },
  { id: 10, text: "There is a special person in my life who cares about my feelings", subscale: "significant_other" },
  { id: 11, text: "My family is willing to help me make decisions", subscale: "family" },
  { id: 12, text: "I can talk about my problems with my friends", subscale: "friends" }
];

// MSPSS response options with validated scoring (1-7 Likert scale)
const scoreOptions = [
  { value: "1", label: "Very strongly disagree", points: 1 },
  { value: "2", label: "Strongly disagree", points: 2 },
  { value: "3", label: "Mildly disagree", points: 3 },
  { value: "4", label: "Neutral", points: 4 },
  { value: "5", label: "Mildly agree", points: 5 },
  { value: "6", label: "Strongly agree", points: 6 },
  { value: "7", label: "Very strongly agree", points: 7 }
];

export default function MSPSSAssessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<MSPSSResult | null>(null);

  const handleAnswer = (questionId: number, points: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: points }));
  };

  const nextQuestion = () => {
    if (currentQuestion < mspssQuestions.length - 1) {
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

  // MSPSS scoring algorithm based on Zimet et al. (1988)
  const calculateResult = () => {
    // Calculate subscale scores (average of items in each subscale)
    const familyItems = mspssQuestions.filter(q => q.subscale === "family");
    const friendsItems = mspssQuestions.filter(q => q.subscale === "friends");
    const significantOtherItems = mspssQuestions.filter(q => q.subscale === "significant_other");

    const familySum = familyItems.reduce((sum, item) => sum + (answers[item.id] || 1), 0);
    const friendsSum = friendsItems.reduce((sum, item) => sum + (answers[item.id] || 1), 0);
    const significantOtherSum = significantOtherItems.reduce((sum, item) => sum + (answers[item.id] || 1), 0);

    const familyScore = familySum / familyItems.length;
    const friendsScore = friendsSum / friendsItems.length;
    const significantOtherScore = significantOtherSum / significantOtherItems.length;

    const totalScore = (familyScore + friendsScore + significantOtherScore) / 3;

    // Determine support levels based on validated cutoffs
    const getSupportLevel = (score: number): string => {
      if (score >= 1.0 && score <= 2.9) return "Low";
      if (score >= 3.0 && score <= 5.0) return "Moderate";
      if (score >= 5.1 && score <= 7.0) return "High";
      return "Moderate";
    };

    const familySupportLevel = getSupportLevel(familyScore);
    const friendsSupportLevel = getSupportLevel(friendsScore);
    const significantOtherSupportLevel = getSupportLevel(significantOtherScore);

    // Overall support level
    let overallSupport: MSPSSResult["overallSupport"];
    if (totalScore >= 5.1) overallSupport = "high";
    else if (totalScore >= 3.0) overallSupport = "moderate";
    else overallSupport = "low";

    // Generate clinical interpretation and recommendations
    let clinicalInterpretation: string;
    let description: string;
    let recommendations: string[];

    if (overallSupport === "high") {
      clinicalInterpretation = "High perceived social support across multiple domains. Strong social network resources.";
      description = "You perceive high levels of social support from family, friends, and significant others. This is associated with better mental health outcomes and resilience.";
      recommendations = [
        "Continue nurturing your existing supportive relationships",
        "Consider ways to give back to your support network",
        "Use your strong support system during times of stress",
        "Be available to support others in your network",
        "Maintain regular contact with supportive people"
      ];
    } else if (overallSupport === "moderate") {
      clinicalInterpretation = "Moderate perceived social support. Some supportive relationships present with room for enhancement.";
      description = "You have moderate levels of social support. While some supportive relationships exist, strengthening your social network could be beneficial.";
      recommendations = [
        "Work on strengthening existing relationships",
        "Consider expanding your social network gradually",
        "Practice open communication with family and friends",
        "Seek out new social activities or groups with shared interests",
        "Consider relationship counseling if family support is low",
        "Develop skills for building and maintaining friendships"
      ];
    } else {
      clinicalInterpretation = "Low perceived social support. Limited social network resources may impact well-being.";
      description = "You perceive low levels of social support, which may impact your mental health and ability to cope with stress. Building stronger social connections is recommended.";
      recommendations = [
        "IMPORTANT: Consider working with a counselor to address relationship patterns",
        "Gradually work on building new supportive relationships",
        "Join support groups or community organizations",
        "Consider family therapy if family relationships are strained",
        "Develop social skills and communication abilities",
        "Look into community mental health resources",
        "Consider whether depression or anxiety is affecting relationship perception"
      ];
    }

    setResult({
      totalScore: Math.round(totalScore * 100) / 100,
      familyScore: Math.round(familyScore * 100) / 100,
      friendsScore: Math.round(friendsScore * 100) / 100,
      significantOtherScore: Math.round(significantOtherScore * 100) / 100,
      overallSupport,
      familySupportLevel,
      friendsSupportLevel,
      significantOtherSupportLevel,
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

  const getSupportColor = (level: string) => {
    switch (level) {
      case "High": return "text-green-700 bg-green-50 border-green-300";
      case "Moderate": return "text-yellow-700 bg-yellow-50 border-yellow-300";
      case "Low": return "text-red-700 bg-red-50 border-red-300";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getSupportIcon = (level: string) => {
    switch (level) {
      case "High": return <CheckCircle className="w-5 h-5" />;
      case "Moderate": return <Info className="w-5 h-5" />;
      case "Low": return <AlertTriangle className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  if (isComplete && result) {
    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="bg-sage-50 border-b">
          <CardTitle className="text-center flex items-center justify-center gap-2 text-sage-800">
            <Users className="w-6 h-6" />
            MSPSS Assessment Results
          </CardTitle>
          <p className="text-center text-sm text-sage-600">
            Multidimensional Scale of Perceived Social Support
          </p>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {/* Overall Score Display */}
          <div className="text-center">
            <div className="text-5xl font-bold text-sage-700 mb-2">{result.totalScore}<span className="text-2xl text-sage-500">/7.0</span></div>
            <Badge className={`${getSupportColor(result.overallSupport === "high" ? "High" : result.overallSupport === "moderate" ? "Moderate" : "Low")} border-2 px-4 py-2 text-base font-semibold`}>
              <div className="flex items-center gap-2">
                {getSupportIcon(result.overallSupport === "high" ? "High" : result.overallSupport === "moderate" ? "Moderate" : "Low")}
                <span className="capitalize">{result.overallSupport} Social Support</span>
              </div>
            </Badge>
          </div>

          {/* Subscale Scores */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-sage-700 mb-2">{result.familyScore}<span className="text-lg text-sage-500">/7.0</span></div>
              <Badge className={`${getSupportColor(result.familySupportLevel)} border-2 px-3 py-1 text-sm font-semibold mb-2`}>
                {result.familySupportLevel}
              </Badge>
              <div className="text-sm font-medium text-gray-700 flex items-center justify-center gap-2">
                <Heart className="w-4 h-4" />
                Family Support
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-sage-700 mb-2">{result.friendsScore}<span className="text-lg text-sage-500">/7.0</span></div>
              <Badge className={`${getSupportColor(result.friendsSupportLevel)} border-2 px-3 py-1 text-sm font-semibold mb-2`}>
                {result.friendsSupportLevel}
              </Badge>
              <div className="text-sm font-medium text-gray-700 flex items-center justify-center gap-2">
                <Users className="w-4 h-4" />
                Friends Support
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-sage-700 mb-2">{result.significantOtherScore}<span className="text-lg text-sage-500">/7.0</span></div>
              <Badge className={`${getSupportColor(result.significantOtherSupportLevel)} border-2 px-3 py-1 text-sm font-semibold mb-2`}>
                {result.significantOtherSupportLevel}
              </Badge>
              <div className="text-sm font-medium text-gray-700 flex items-center justify-center gap-2">
                <Heart className="w-4 h-4" />
                Significant Other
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

          {/* Low Support Alert */}
          {result.overallSupport === "low" && (
            <div className="bg-orange-50 border-l-4 border-orange-400 p-5 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-orange-900 mb-2">Low Social Support Detected</h4>
                  <p className="text-orange-800 leading-relaxed">
                    Low social support is associated with increased risk for mental health concerns including depression and anxiety. 
                    Building supportive relationships is an important part of overall well-being and resilience.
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

          {/* Social Support Benefits */}
          <div className="bg-green-50 border border-green-300 p-5 rounded-lg">
            <div className="flex items-center gap-3 text-green-800 font-semibold mb-3">
              <Users className="w-5 h-5" />
              <span>Benefits of Strong Social Support</span>
            </div>
            <div className="grid md:grid-cols-2 gap-3 text-green-800 text-sm">
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Mental Health</div>
                <div className="text-xs">Reduced depression and anxiety</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Physical Health</div>
                <div className="text-xs">Better immune function, longevity</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Stress Resilience</div>
                <div className="text-xs">Better coping with life challenges</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Life Satisfaction</div>
                <div className="text-xs">Increased happiness and fulfillment</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
            <Button onClick={resetAssessment} variant="outline" className="flex-1 py-3">
              Take Assessment Again
            </Button>
            <Button className="flex-1 py-3 bg-sage-600 hover:bg-sage-700 text-white">
              Find Support Resources
            </Button>
            <Button variant="outline" className="flex-1 py-3 border-sage-300 text-sage-700 hover:bg-sage-50">
              Contact Therapist
            </Button>
          </div>

          {/* Clinical Disclaimer */}
          <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
            <p className="font-semibold mb-1">Clinical Validation & Disclaimer:</p>
            <p className="mb-2">
              The MSPSS is a validated social support assessment tool developed by Zimet et al. (1988). 
              Validation study: <em>Journal of Personality Assessment</em>, 52(1), 30-41.
            </p>
            <p>
              <strong>Important:</strong> This assessment measures perceived social support, which may differ from actual available support. 
              Results should be considered in context with other factors affecting well-being and discussed with a mental health professional if concerning.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Assessment Questions Interface
  const progress = ((currentQuestion + 1) / mspssQuestions.length) * 100;
  const currentQ = mspssQuestions[currentQuestion];
  const hasAnswered = answers[currentQ.id] !== undefined;
  const isLastQuestion = currentQuestion === mspssQuestions.length - 1;

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader className="bg-sage-50 border-b">
        <CardTitle className="flex items-center gap-2 text-sage-800">
          <Users className="w-6 h-6" />
          MSPSS Social Support Assessment
        </CardTitle>
        <div className="space-y-3 pt-2">
          <div className="flex justify-between text-sm text-sage-700 font-medium">
            <span>Question {currentQuestion + 1} of {mspssQuestions.length}</span>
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
            We are interested in how you feel about the following statements. Read each statement carefully.
          </p>
          <p className="text-sm text-blue-700 mt-2">
            Indicate how you feel about each statement by selecting the response that best describes your feelings.
          </p>
        </div>

        {/* Current Question */}
        <div className="bg-white border border-gray-200 p-6 rounded-lg">
          <div className="flex items-start gap-3 mb-6">
            <Badge variant="outline" className="text-xs font-semibold border-sage-300 text-sage-700 px-2 py-1 mt-1">
              {currentQ.subscale.replace("_", " ").toUpperCase()}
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
          <p className="font-semibold mb-1">About MSPSS:</p>
          <p>
            The Multidimensional Scale of Perceived Social Support measures perceived adequacy of support from 
            three sources: family, friends, and a significant other. It assesses subjective assessment of social support adequacy.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
