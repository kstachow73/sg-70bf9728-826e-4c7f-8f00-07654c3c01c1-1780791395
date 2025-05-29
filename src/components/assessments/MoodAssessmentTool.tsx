
import { useState, useCallback, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle, Brain, Heart, Shield, Phone } from "lucide-react";

interface Question {
  id: string;
  text: string;
  category: "depression" | "anxiety" | "stress" | "general";
  options: { value: number; label: string }[];
}

interface AssessmentResult {
  category: string;
  score: number;
  maxScore: number;
  level: "minimal" | "mild" | "moderate" | "severe";
  description: string;
  recommendations: string[];
}

export default function MoodAssessmentTool() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [results, setResults] = useState<AssessmentResult[]>([]);

  const questions: Question[] = useMemo(() => [
    // Depression Questions (PHQ-9 based)
    {
      id: "dep1",
      text: "Over the last 2 weeks, how often have you been bothered by little interest or pleasure in doing things?",
      category: "depression",
      options: [
        { value: 0, label: "Not at all" },
        { value: 1, label: "Several days" },
        { value: 2, label: "More than half the days" },
        { value: 3, label: "Nearly every day" }
      ]
    },
    {
      id: "dep2",
      text: "Over the last 2 weeks, how often have you been bothered by feeling down, depressed, or hopeless?",
      category: "depression",
      options: [
        { value: 0, label: "Not at all" },
        { value: 1, label: "Several days" },
        { value: 2, label: "More than half the days" },
        { value: 3, label: "Nearly every day" }
      ]
    },
    {
      id: "dep3",
      text: "Over the last 2 weeks, how often have you been bothered by trouble falling or staying asleep, or sleeping too much?",
      category: "depression",
      options: [
        { value: 0, label: "Not at all" },
        { value: 1, label: "Several days" },
        { value: 2, label: "More than half the days" },
        { value: 3, label: "Nearly every day" }
      ]
    },
    {
      id: "dep4",
      text: "Over the last 2 weeks, how often have you been bothered by feeling tired or having little energy?",
      category: "depression",
      options: [
        { value: 0, label: "Not at all" },
        { value: 1, label: "Several days" },
        { value: 2, label: "More than half the days" },
        { value: 3, label: "Nearly every day" }
      ]
    },
    // Anxiety Questions (GAD-7 based)
    {
      id: "anx1",
      text: "Over the last 2 weeks, how often have you been bothered by feeling nervous, anxious, or on edge?",
      category: "anxiety",
      options: [
        { value: 0, label: "Not at all" },
        { value: 1, label: "Several days" },
        { value: 2, label: "More than half the days" },
        { value: 3, label: "Nearly every day" }
      ]
    },
    {
      id: "anx2",
      text: "Over the last 2 weeks, how often have you been bothered by not being able to stop or control worrying?",
      category: "anxiety",
      options: [
        { value: 0, label: "Not at all" },
        { value: 1, label: "Several days" },
        { value: 2, label: "More than half the days" },
        { value: 3, label: "Nearly every day" }
      ]
    },
    {
      id: "anx3",
      text: "Over the last 2 weeks, how often have you been bothered by worrying too much about different things?",
      category: "anxiety",
      options: [
        { value: 0, label: "Not at all" },
        { value: 1, label: "Several days" },
        { value: 2, label: "More than half the days" },
        { value: 3, label: "Nearly every day" }
      ]
    },
    {
      id: "anx4",
      text: "Over the last 2 weeks, how often have you been bothered by trouble relaxing?",
      category: "anxiety",
      options: [
        { value: 0, label: "Not at all" },
        { value: 1, label: "Several days" },
        { value: 2, label: "More than half the days" },
        { value: 3, label: "Nearly every day" }
      ]
    },
    // Stress Questions
    {
      id: "stress1",
      text: "Over the last 2 weeks, how often have you felt overwhelmed by daily responsibilities?",
      category: "stress",
      options: [
        { value: 0, label: "Not at all" },
        { value: 1, label: "Several days" },
        { value: 2, label: "More than half the days" },
        { value: 3, label: "Nearly every day" }
      ]
    },
    {
      id: "stress2",
      text: "Over the last 2 weeks, how often have you had difficulty concentrating on tasks?",
      category: "stress",
      options: [
        { value: 0, label: "Not at all" },
        { value: 1, label: "Several days" },
        { value: 2, label: "More than half the days" },
        { value: 3, label: "Nearly every day" }
      ]
    }
  ], []);

  const handleAnswer = useCallback((questionId: string, value: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  }, []);

  const calculateResults = useCallback(() => {
    const categories = ["depression", "anxiety", "stress"];
    const calculatedResults: AssessmentResult[] = [];

    categories.forEach(category => {
      const categoryQuestions = questions.filter(q => q.category === category);
      const categoryScore = categoryQuestions.reduce((sum, q) => sum + (answers[q.id] || 0), 0);
      const maxScore = categoryQuestions.length * 3;

      let level: "minimal" | "mild" | "moderate" | "severe";
      let description: string;
      let recommendations: string[];

      if (category === "depression") {
        if (categoryScore <= 4) {
          level = "minimal";
          description = "Your responses suggest minimal depression symptoms.";
          recommendations = [
            "Continue maintaining healthy lifestyle habits",
            "Stay connected with supportive friends and family",
            "Consider mindfulness or meditation practices"
          ];
        } else if (categoryScore <= 9) {
          level = "mild";
          description = "Your responses suggest mild depression symptoms.";
          recommendations = [
            "Consider speaking with a mental health professional",
            "Engage in regular physical activity",
            "Maintain a consistent sleep schedule",
            "Practice stress management techniques"
          ];
        } else if (categoryScore <= 14) {
          level = "moderate";
          description = "Your responses suggest moderate depression symptoms.";
          recommendations = [
            "Strongly consider professional counseling or therapy",
            "Reach out to trusted friends, family, or support groups",
            "Consider consulting with your primary care physician",
            "Engage in activities that bring you joy and meaning"
          ];
        } else {
          level = "severe";
          description = "Your responses suggest severe depression symptoms.";
          recommendations = [
            "Seek professional help immediately",
            "Contact a mental health crisis line if needed",
            "Consider both therapy and medication evaluation",
            "Ensure you have a strong support system in place"
          ];
        }
      } else if (category === "anxiety") {
        if (categoryScore <= 4) {
          level = "minimal";
          description = "Your responses suggest minimal anxiety symptoms.";
          recommendations = [
            "Continue current coping strategies",
            "Practice relaxation techniques regularly",
            "Maintain work-life balance"
          ];
        } else if (categoryScore <= 9) {
          level = "mild";
          description = "Your responses suggest mild anxiety symptoms.";
          recommendations = [
            "Learn and practice anxiety management techniques",
            "Consider therapy to develop coping skills",
            "Limit caffeine and alcohol intake",
            "Practice deep breathing exercises"
          ];
        } else if (categoryScore <= 14) {
          level = "moderate";
          description = "Your responses suggest moderate anxiety symptoms.";
          recommendations = [
            "Seek professional counseling or therapy",
            "Consider cognitive-behavioral therapy (CBT)",
            "Practice mindfulness and grounding techniques",
            "Evaluate lifestyle factors that may increase anxiety"
          ];
        } else {
          level = "severe";
          description = "Your responses suggest severe anxiety symptoms.";
          recommendations = [
            "Seek immediate professional help",
            "Consider both therapy and medication evaluation",
            "Learn crisis management techniques",
            "Build a strong support network"
          ];
        }
      } else {
        if (categoryScore <= 2) {
          level = "minimal";
          description = "Your responses suggest minimal stress levels.";
          recommendations = [
            "Continue current stress management practices",
            "Maintain healthy boundaries",
            "Regular self-care activities"
          ];
        } else if (categoryScore <= 4) {
          level = "mild";
          description = "Your responses suggest mild stress levels.";
          recommendations = [
            "Implement stress reduction techniques",
            "Prioritize tasks and responsibilities",
            "Ensure adequate rest and recreation"
          ];
        } else if (categoryScore <= 6) {
          level = "moderate";
          description = "Your responses suggest moderate stress levels.";
          recommendations = [
            "Consider professional stress management counseling",
            "Evaluate and modify stressful situations when possible",
            "Practice regular stress-relief activities"
          ];
        } else {
          level = "severe";
          description = "Your responses suggest high stress levels.";
          recommendations = [
            "Seek professional help for stress management",
            "Consider therapy to develop coping strategies",
            "Evaluate major life stressors and seek support"
          ];
        }
      }

      calculatedResults.push({
        category: category.charAt(0).toUpperCase() + category.slice(1),
        score: categoryScore,
        maxScore,
        level,
        description,
        recommendations
      });
    });

    setResults(calculatedResults);
    setIsComplete(true);
  }, [answers, questions]);

  const nextQuestion = useCallback(() => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      calculateResults();
    }
  }, [currentQuestion, questions.length, calculateResults]);

  const previousQuestion = useCallback(() => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  }, [currentQuestion]);

  const resetAssessment = useCallback(() => {
    setCurrentQuestion(0);
    setAnswers({});
    setIsComplete(false);
    setResults([]);
  }, []);

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentQ = questions[currentQuestion];
  const hasAnswer = answers[currentQ?.id] !== undefined;

  const getLevelColor = (level: string) => {
    switch (level) {
      case "minimal": return "bg-green-100 text-green-800";
      case "mild": return "bg-yellow-100 text-yellow-800";
      case "moderate": return "bg-orange-100 text-orange-800";
      case "severe": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case "minimal": return <CheckCircle className="h-5 w-5 text-green-600" />;
      case "mild": return <AlertCircle className="h-5 w-5 text-yellow-600" />;
      case "moderate": return <AlertCircle className="h-5 w-5 text-orange-600" />;
      case "severe": return <AlertCircle className="h-5 w-5 text-red-600" />;
      default: return <Brain className="h-5 w-5 text-gray-600" />;
    }
  };

  if (isComplete) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Card className="border-sage-200">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-sage-900 flex items-center justify-center gap-2">
              <Brain className="h-6 w-6" />
              Your Mental Health Assessment Results
            </CardTitle>
            <p className="text-sage-600">
              Based on your responses, here's an overview of your current mental health status
            </p>
          </CardHeader>
        </Card>

        {results.map((result, index) => (
          <Card key={index} className="border-sage-200">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
                  {result.category === "Depression" && <Heart className="h-5 w-5 text-sage-600" />}
                  {result.category === "Anxiety" && <AlertCircle className="h-5 w-5 text-sage-600" />}
                  {result.category === "Stress" && <Brain className="h-5 w-5 text-sage-600" />}
                  {result.category}
                </CardTitle>
                <div className="flex items-center gap-2">
                  {getLevelIcon(result.level)}
                  <Badge className={getLevelColor(result.level)}>
                    {result.level.charAt(0).toUpperCase() + result.level.slice(1)}
                  </Badge>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">
                  Score: {result.score}/{result.maxScore}
                </span>
                <Progress value={(result.score / result.maxScore) * 100} className="flex-1" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">{result.description}</p>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Recommendations:</h4>
                <ul className="space-y-1">
                  {result.recommendations.map((rec, idx) => (
                    <li key={idx} className="text-gray-600 flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-sage-600 mt-0.5 flex-shrink-0" />
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}

        <Card className="border-sage-200 bg-sage-50">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <Shield className="h-6 w-6 text-sage-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Important Note</h3>
                <p className="text-gray-700 mb-4">
                  This assessment is for informational purposes only and is not a substitute for professional 
                  mental health evaluation. If you're experiencing thoughts of self-harm or suicide, please 
                  seek immediate help.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    asChild 
                    className="bg-sage-600 hover:bg-sage-700 text-white"
                  >
                    <a href="https://ahealthieryoucounselingcenter.clientsecure.me" target="_blank" rel="noopener noreferrer">
                      Schedule Professional Consultation
                    </a>
                  </Button>
                  <Button 
                    asChild 
                    variant="outline" 
                    className="border-red-300 text-red-700 hover:bg-red-50"
                  >
                    <a href="tel:988">
                      <Phone className="h-4 w-4 mr-2" />
                      Crisis Line: 988
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center">
          <Button 
            onClick={resetAssessment}
            variant="outline"
            className="border-sage-300 text-sage-700 hover:bg-sage-50"
          >
            Take Assessment Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="border-sage-200">
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <CardTitle className="text-xl text-sage-900">
              Mental Health Assessment
            </CardTitle>
            <span className="text-sm text-sage-600">
              Question {currentQuestion + 1} of {questions.length}
            </span>
          </div>
          <Progress value={progress} className="w-full" />
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {currentQ.text}
            </h3>
            
            <div className="space-y-3">
              {currentQ.options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(currentQ.id, option.value)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    answers[currentQ.id] === option.value
                      ? "border-sage-500 bg-sage-50 text-sage-900"
                      : "border-gray-200 hover:border-sage-300 hover:bg-sage-25"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      answers[currentQ.id] === option.value
                        ? "border-sage-500 bg-sage-500"
                        : "border-gray-300"
                    }`}>
                      {answers[currentQ.id] === option.value && (
                        <div className="w-full h-full rounded-full bg-white scale-50"></div>
                      )}
                    </div>
                    <span className="font-medium">{option.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex justify-between pt-4">
            <Button
              onClick={previousQuestion}
              disabled={currentQuestion === 0}
              variant="outline"
              className="border-sage-300 text-sage-700 hover:bg-sage-50"
            >
              Previous
            </Button>
            
            <Button
              onClick={nextQuestion}
              disabled={!hasAnswer}
              className="bg-sage-600 hover:bg-sage-700 text-white"
            >
              {currentQuestion === questions.length - 1 ? "Complete Assessment" : "Next"}
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          This assessment takes approximately 3-5 minutes to complete and is completely confidential.
        </p>
      </div>
    </div>
  );
}
