
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info, TrendingUp } from "lucide-react";

interface ORSResult {
  totalScore: number;
  individualScore: number;
  relationalScore: number;
  socialScore: number;
  overallScore: number;
  wellbeing: "severe-distress" | "moderate-distress" | "mild-distress" | "normal-range" | "high-wellbeing";
  description: string;
  recommendations: string[];
  clinicalInterpretation: string;
}

// ORS domains
const orsDomains = [
  {
    id: 1,
    title: "Individual",
    description: "How are you doing personally?",
    leftLabel: "I feel terrible",
    rightLabel: "I feel great"
  },
  {
    id: 2,
    title: "Relational", 
    description: "How are things going in your relationships with people close to you?",
    leftLabel: "Very difficult",
    rightLabel: "Going great"
  },
  {
    id: 3,
    title: "Social",
    description: "How are things going at work/school?",
    leftLabel: "Very difficult", 
    rightLabel: "Going great"
  },
  {
    id: 4,
    title: "Overall",
    description: "Overall, how is your life going?",
    leftLabel: "Very difficult",
    rightLabel: "Going great"
  }
];

export default function ORSAssessment() {
  const [currentDomain, setCurrentDomain] = useState(0);
  const [scores, setScores] = useState<Record<number, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<ORSResult | null>(null);

  const handleScoreChange = (domainId: number, score: number) => {
    setScores(prev => ({ ...prev, [domainId]: score }));
  };

  const nextDomain = () => {
    if (currentDomain < orsDomains.length - 1) {
      setCurrentDomain(prev => prev + 1);
    } else {
      calculateResult();
    }
  };

  const previousDomain = () => {
    if (currentDomain > 0) {
      setCurrentDomain(prev => prev - 1);
    }
  };

  // ORS scoring algorithm based on Miller et al. (2003)
  const calculateResult = () => {
    const individualScore = scores[1] || 0;
    const relationalScore = scores[2] || 0;
    const socialScore = scores[3] || 0;
    const overallScore = scores[4] || 0;
    
    const totalScore = individualScore + relationalScore + socialScore + overallScore;

    let wellbeing: ORSResult["wellbeing"];
    let description: string;
    let clinicalInterpretation: string;
    let recommendations: string[];

    // ORS cutoff scores based on validation research
    if (totalScore >= 0 && totalScore <= 15) {
      wellbeing = "severe-distress";
      clinicalInterpretation = "Severe distress indicated. Total ORS score suggests significant impairment in multiple life areas.";
      description = "Your responses indicate severe distress across multiple areas of your life. This level of distress typically requires professional support.";
      recommendations = [
        "IMPORTANT: Professional mental health support is strongly recommended",
        "Contact a therapist, counselor, or mental health crisis service immediately",
        "Consider comprehensive mental health evaluation and treatment",
        "Ensure you have crisis support available if needed",
        "Address safety concerns and develop coping strategies",
        "Consider both individual therapy and medication evaluation"
      ];
    } else if (totalScore > 15 && totalScore <= 25) {
      wellbeing = "moderate-distress";
      clinicalInterpretation = "Moderate distress indicated. ORS score suggests notable difficulties that would benefit from professional attention.";
      description = "Your responses indicate moderate distress in several life areas. Professional support would be beneficial for addressing these concerns.";
      recommendations = [
        "Consider professional counseling or therapy",
        "Work on specific areas of difficulty with professional guidance",
        "Develop coping strategies for managing current stressors",
        "Consider both individual and/or family/relationship therapy as appropriate",
        "Focus on building support systems and self-care practices",
        "Monitor progress and adjust treatment as needed"
      ];
    } else if (totalScore > 25 && totalScore <= 32) {
      wellbeing = "mild-distress";
      clinicalInterpretation = "Mild distress indicated. ORS score suggests some life difficulties that may benefit from attention.";
      description = "Your responses indicate mild distress in some life areas. While manageable, addressing these concerns proactively could be helpful.";
      recommendations = [
        "Consider counseling or therapy for specific concerns",
        "Focus on self-care and stress management strategies",
        "Work on strengthening relationships and social connections",
        "Address work/school stressors and life balance",
        "Consider preventive mental health approaches",
        "Monitor symptoms and seek help if they worsen"
      ];
    } else if (totalScore > 32 && totalScore <= 36) {
      wellbeing = "normal-range";
      clinicalInterpretation = "Normal range wellbeing. ORS score indicates generally good functioning across life areas.";
      description = "Your responses indicate good overall wellbeing and functioning. You appear to be managing life's challenges effectively.";
      recommendations = [
        "Continue maintaining current positive coping strategies",
        "Keep up with self-care and healthy lifestyle practices",
        "Maintain strong relationships and social connections",
        "Continue effective work/school management approaches",
        "Consider occasional check-ins with mental health resources",
        "Focus on continued personal growth and development"
      ];
    } else {
      wellbeing = "high-wellbeing";
      clinicalInterpretation = "High wellbeing indicated. ORS score suggests excellent functioning and life satisfaction.";
      description = "Your responses indicate excellent wellbeing and life satisfaction across all major life areas. You appear to be thriving.";
      recommendations = [
        "Continue the positive practices contributing to your wellbeing",
        "Consider sharing your strengths and strategies with others",
        "Maintain your current approach to life balance and relationships",
        "Focus on continued growth and helping others",
        "Use your strengths to support friends and family",
        "Consider mentoring or volunteer opportunities"
      ];
    }

    setResult({
      totalScore,
      individualScore,
      relationalScore, 
      socialScore,
      overallScore,
      wellbeing,
      description,
      clinicalInterpretation,
      recommendations
    });
    setIsComplete(true);
  };

  const resetAssessment = () => {
    setCurrentDomain(0);
    setScores({});
    setIsComplete(false);
    setResult(null);
  };

  const getWellbeingColor = (wellbeing: string) => {
    switch (wellbeing) {
      case "high-wellbeing": return "text-green-700 bg-green-50 border-green-300";
      case "normal-range": return "text-green-600 bg-green-50 border-green-200";
      case "mild-distress": return "text-yellow-700 bg-yellow-50 border-yellow-300";
      case "moderate-distress": return "text-orange-700 bg-orange-50 border-orange-300";
      case "severe-distress": return "text-red-700 bg-red-50 border-red-300";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getWellbeingIcon = (wellbeing: string) => {
    switch (wellbeing) {
      case "high-wellbeing": return <CheckCircle className="w-5 h-5" />;
      case "normal-range": return <CheckCircle className="w-5 h-5" />;
      case "mild-distress": return <Info className="w-5 h-5" />;
      case "moderate-distress": return <AlertTriangle className="w-5 h-5" />;
      case "severe-distress": return <AlertTriangle className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  if (isComplete && result) {
    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="bg-sage-50 border-b">
          <CardTitle className="text-center flex items-center justify-center gap-2 text-sage-800">
            <TrendingUp className="w-6 h-6" />
            ORS Assessment Results
          </CardTitle>
          <p className="text-center text-sm text-sage-600">
            Outcome Rating Scale - Measuring therapeutic outcomes and wellbeing
          </p>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {/* Score Display */}
          <div className="text-center">
            <div className="text-5xl font-bold text-sage-700 mb-2">{result.totalScore}<span className="text-2xl text-sage-500">/40</span></div>
            <Badge className={`${getWellbeingColor(result.wellbeing)} border-2 px-4 py-2 text-base font-semibold`}>
              <div className="flex items-center gap-2">
                {getWellbeingIcon(result.wellbeing)}
                <span className="capitalize">{result.wellbeing.replace("-", " ")}</span>
              </div>
            </Badge>
          </div>

          {/* Domain Breakdown */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span className="font-medium">Individual Wellbeing</span>
                <span className="font-bold text-sage-700">{result.individualScore}/10</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span className="font-medium">Relational Wellbeing</span>
                <span className="font-bold text-sage-700">{result.relationalScore}/10</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span className="font-medium">Social/Work Wellbeing</span>
                <span className="font-bold text-sage-700">{result.socialScore}/10</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span className="font-medium">Overall Wellbeing</span>
                <span className="font-bold text-sage-700">{result.overallScore}/10</span>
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

          {/* Severe Distress Alert */}
          {result.wellbeing === "severe-distress" && (
            <div className="bg-red-50 border-2 border-red-400 p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3 text-red-800 font-bold mb-4">
                <AlertTriangle className="w-7 h-7" />
                <span className="text-lg">PROFESSIONAL SUPPORT NEEDED</span>
              </div>
              <p className="text-red-800 font-semibold mb-4 text-base">
                Your responses indicate severe distress requiring immediate professional attention. Please reach out for help - you are not alone.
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

          {/* Wellbeing Tips */}
          <div className="bg-green-50 border border-green-300 p-5 rounded-lg">
            <div className="flex items-center gap-3 text-green-800 font-semibold mb-3">
              <TrendingUp className="w-5 h-5" />
              <span>Wellbeing Enhancement Areas</span>
            </div>
            <div className="grid md:grid-cols-2 gap-3 text-green-800 text-sm">
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Individual Care</div>
                <div className="text-xs">Self-care, mental health, personal growth</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Relationships</div>
                <div className="text-xs">Family, friends, romantic partnerships</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Work/School</div>
                <div className="text-xs">Professional life, education, career</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Life Balance</div>
                <div className="text-xs">Overall life satisfaction and meaning</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
            <Button onClick={resetAssessment} variant="outline" className="flex-1 py-3">
              Take Assessment Again
            </Button>
            <Button className="flex-1 py-3 bg-sage-600 hover:bg-sage-700 text-white">
              Find Wellbeing Resources
            </Button>
            <Button variant="outline" className="flex-1 py-3 border-sage-300 text-sage-700 hover:bg-sage-50">
              Contact Therapist
            </Button>
          </div>

          {/* Clinical Disclaimer */}
          <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
            <p className="font-semibold mb-1">Clinical Validation & Disclaimer:</p>
            <p className="mb-2">
              The Outcome Rating Scale (ORS) is a validated brief outcome measure developed by Miller et al. (2003). 
              Validation study: <em>Journal of Brief Therapy</em>, 2(1), 91-99.
            </p>
            <p>
              <strong>Important:</strong> This assessment is a therapeutic outcome measure and does not constitute a diagnosis. 
              It is designed to track progress and wellbeing over time. Results should be discussed with a mental health professional.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Visual Analog Scale Interface
  const progress = ((currentDomain + 1) / orsDomains.length) * 100;
  const currentQ = orsDomains[currentDomain];
  const hasAnswered = scores[currentQ.id] !== undefined;
  const isLastDomain = currentDomain === orsDomains.length - 1;

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader className="bg-sage-50 border-b">
        <CardTitle className="flex items-center gap-2 text-sage-800">
          <TrendingUp className="w-6 h-6" />
          Outcome Rating Scale (ORS)
        </CardTitle>
        <div className="space-y-3 pt-2">
          <div className="flex justify-between text-sm text-sage-700 font-medium">
            <span>Domain {currentDomain + 1} of {orsDomains.length}</span>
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
            Please rate how you are doing in each area of your life by moving the slider.
          </p>
          <p className="text-sm text-blue-700 mt-2">
            The left side represents difficulties and the right side represents things going well.
          </p>
        </div>

        {/* Current Domain */}
        <div className="bg-white border border-gray-200 p-8 rounded-lg">
          <div className="text-center mb-8">
            <Badge variant="outline" className="text-sm font-semibold border-sage-300 text-sage-700 px-4 py-2 mb-4">
              {currentQ.title}
            </Badge>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4 leading-relaxed">
              {currentQ.description}
            </h3>
          </div>
          
          <div className="space-y-6">
            {/* Visual Analog Scale */}
            <div className="relative">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>{currentQ.leftLabel}</span>
                <span>{currentQ.rightLabel}</span>
              </div>
              
              <div className="relative h-8 bg-gradient-to-r from-red-200 via-yellow-200 to-green-200 rounded-lg">
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.1"
                  value={scores[currentQ.id] || 0}
                  onChange={(e) => handleScoreChange(currentQ.id, parseFloat(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div 
                  className="absolute top-0 w-4 h-8 bg-sage-600 rounded shadow-lg pointer-events-none transform -translate-x-2"
                  style={{ left: `${((scores[currentQ.id] || 0) / 10) * 100}%` }}
                />
              </div>
              
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0</span>
                <span>5</span>
                <span>10</span>
              </div>
            </div>

            {/* Current Score Display */}
            <div className="text-center">
              <div className="text-3xl font-bold text-sage-700">
                {(scores[currentQ.id] || 0).toFixed(1)}
              </div>
              <div className="text-sm text-gray-600">Current Rating</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-6 border-t border-gray-200">
          <Button
            onClick={previousDomain}
            disabled={currentDomain === 0}
            variant="outline"
            className="px-6 py-3 border-sage-300 text-sage-700 hover:bg-sage-50"
          >
            ← Previous
          </Button>
          
          <Button
            onClick={nextDomain}
            disabled={!hasAnswered}
            className="px-8 py-3 bg-sage-600 hover:bg-sage-700 text-white font-semibold"
          >
            {isLastDomain ? "Calculate Results →" : "Next →"}
          </Button>
        </div>

        {/* Clinical Information */}
        <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded border-t-2 border-sage-200">
          <p className="font-semibold mb-1">About ORS:</p>
          <p>
            The Outcome Rating Scale is a brief visual analog scale that measures therapeutic outcomes and general wellbeing 
            across four key domains of life functioning. It is commonly used to track progress in therapy.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
