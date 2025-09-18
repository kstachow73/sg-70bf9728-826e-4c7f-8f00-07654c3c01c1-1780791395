

import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, Brain, Heart, Activity, Users, Apple, Shield, Lightbulb, Zap, Moon, Clock, TrendingUp, Wine, Target } from "lucide-react";
import Link from "next/link";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import { useState } from "react";

// Import all assessment components
import { PHQ9Assessment } from "@/components/wellness/PHQ9Assessment";
import { GAD7Assessment } from "@/components/wellness/GAD7Assessment";
import { PHQ2Assessment } from "@/components/wellness/PHQ2Assessment";
import { GAD2Assessment } from "@/components/wellness/GAD2Assessment";
import { DASS21Assessment } from "@/components/wellness/DASS21Assessment";
import { PCL5Assessment } from "@/components/wellness/PCL5Assessment";
import { ASRSAssessment } from "@/components/wellness/ASRSAssessment";
import { AQ10Assessment } from "@/components/wellness/AQ10Assessment";
import { PSS10Assessment } from "@/components/wellness/PSS10Assessment";
import { PSQIAssessment } from "@/components/wellness/PSQIAssessment";
import { EpworthSleepinessScale } from "@/components/wellness/EpworthSleepinessScale";
import { MSPSSAssessment } from "@/components/wellness/MSPSSAssessment";
import { HabitLoopTracker } from "@/components/wellness/HabitLoopTracker";
import { RASAssessment } from "@/components/wellness/RASAssessment";
import { ORSAssessment } from "@/components/wellness/ORSAssessment";
import { StagesOfChangeAssessment } from "@/components/wellness/StagesOfChangeAssessment";
import { SMARTGoalsFramework } from "@/components/wellness/SMARTGoalsFramework";
import { BDI2Assessment } from "@/components/wellness/BDI2Assessment";
import { BriefResilienceScale } from "@/components/wellness/BriefResilienceScale";
import { WHO5WellbeingIndex } from "@/components/wellness/WHO5WellbeingIndex";
import { AUDITAssessment } from "@/components/wellness/AUDITAssessment";
import { CAGEQuestionnaire } from "@/components/wellness/CAGEQuestionnaire";
import { RelationshipAssessment } from "@/components/wellness/RelationshipAssessment";
import { MindfulAttentionScale } from "@/components/wellness/MindfulAttentionScale";
import { SCOFF_EatingDisorder } from "@/components/wellness/SCOFF_EatingDisorder";
import { SocialSupportScale } from "@/components/wellness/SocialSupportScale";

export default function MentalHealthAssessmentsPage() {
  const [selectedAssessment, setSelectedAssessment] = useState<string | null>(null);

  const assessmentCategories = [
    {
      title: "Depression & Mood",
      icon: Brain,
      color: "blue",
      assessments: [
        {
          id: "phq9",
          title: "PHQ-9 Depression Assessment",
          description: "Comprehensive 9-item depression screening tool used by healthcare professionals worldwide",
          component: PHQ9Assessment,
          time: "3-5 minutes",
          type: "Clinical Standard"
        },
        {
          id: "phq2",
          title: "PHQ-2 Brief Depression Screen",
          description: "Quick 2-question depression screening for initial assessment",
          component: PHQ2Assessment,
          time: "1 minute",
          type: "Quick Screen"
        },
        {
          id: "bdi2",
          title: "Beck Depression Inventory-II",
          description: "Gold standard 21-item depression assessment with detailed symptom analysis",
          component: BDI2Assessment,
          time: "5-7 minutes",
          type: "Comprehensive"
        }
      ]
    },
    {
      title: "Anxiety & Stress",
      icon: Activity,
      color: "orange",
      assessments: [
        {
          id: "gad7",
          title: "GAD-7 Anxiety Assessment",
          description: "Widely-used 7-item tool for measuring generalized anxiety disorder symptoms",
          component: GAD7Assessment,
          time: "2-3 minutes",
          type: "Clinical Standard"
        },
        {
          id: "gad2",
          title: "GAD-2 Brief Anxiety Screen",
          description: "Quick 2-question anxiety screening tool for initial assessment",
          component: GAD2Assessment,
          time: "1 minute",
          type: "Quick Screen"
        },
        {
          id: "dass21",
          title: "DASS-21 Comprehensive Scale",
          description: "Measures depression, anxiety, and stress with detailed subscale analysis",
          component: DASS21Assessment,
          time: "5-7 minutes",
          type: "Comprehensive"
        },
        {
          id: "pss10",
          title: "Perceived Stress Scale (PSS-10)",
          description: "Measures how stressful situations are perceived in your life",
          component: PSS10Assessment,
          time: "3-4 minutes",
          type: "Specialized"
        }
      ]
    },
    {
      title: "Trauma & PTSD",
      icon: Shield,
      color: "red",
      assessments: [
        {
          id: "pcl5",
          title: "PCL-5 PTSD Assessment",
          description: "Comprehensive PTSD screening tool based on DSM-5 criteria",
          component: PCL5Assessment,
          time: "5-7 minutes",
          type: "Clinical Standard"
        }
      ]
    },
    {
      title: "Neurodevelopmental",
      icon: Lightbulb,
      color: "purple",
      assessments: [
        {
          id: "asrs",
          title: "ASRS ADHD Screening",
          description: "Adult ADHD Self-Report Scale for attention and hyperactivity symptoms",
          component: ASRSAssessment,
          time: "3-5 minutes",
          type: "Specialized"
        },
        {
          id: "aq10",
          title: "AQ-10 Autism Screening",
          description: "Brief autism spectrum screening questionnaire for adults",
          component: AQ10Assessment,
          time: "3-4 minutes",
          type: "Specialized"
        }
      ]
    },
    {
      title: "Sleep & Energy",
      icon: Moon,
      color: "indigo",
      assessments: [
        {
          id: "psqi",
          title: "Pittsburgh Sleep Quality Index",
          description: "Comprehensive assessment of sleep quality and disturbances",
          component: PSQIAssessment,
          time: "5-7 minutes",
          type: "Comprehensive"
        },
        {
          id: "epworth",
          title: "Epworth Sleepiness Scale",
          description: "Measures daytime sleepiness and sleep disorder risk",
          component: EpworthSleepinessScale,
          time: "2-3 minutes",
          type: "Specialized"
        }
      ]
    },
    {
      title: "Well-being & Resilience",
      icon: Heart,
      color: "green",
      assessments: [
        {
          id: "who5",
          title: "WHO-5 Well-being Index",
          description: "World Health Organization's brief well-being assessment",
          component: WHO5WellbeingIndex,
          time: "2 minutes",
          type: "Quick Screen"
        },
        {
          id: "brs",
          title: "Brief Resilience Scale",
          description: "Measures your ability to bounce back from stress and adversity",
          component: BriefResilienceScale,
          time: "2-3 minutes",
          type: "Specialized"
        },
        {
          id: "maas",
          title: "Mindful Attention Awareness Scale",
          description: "Assesses dispositional mindfulness and present-moment awareness",
          component: MindfulAttentionScale,
          time: "4-5 minutes",
          type: "Specialized"
        }
      ]
    },
    {
      title: "Social & Relationships",
      icon: Users,
      color: "pink",
      assessments: [
        {
          id: "mspss",
          title: "Social Support Scale (MSPSS)",
          description: "Measures perceived social support from family, friends, and significant others",
          component: MSPSSAssessment,
          time: "3-4 minutes",
          type: "Comprehensive"
        },
        {
          id: "social-support",
          title: "Multidimensional Social Support Scale",
          description: "Comprehensive assessment of social support across multiple domains",
          component: SocialSupportScale,
          time: "4-5 minutes",
          type: "Comprehensive"
        },
        {
          id: "relationship",
          title: "Relationship Satisfaction Assessment",
          description: "Evaluates satisfaction across multiple aspects of romantic relationships",
          component: RelationshipAssessment,
          time: "5-7 minutes",
          type: "Specialized"
        }
      ]
    },
    {
      title: "Substance Use",
      icon: Wine,
      color: "amber",
      assessments: [
        {
          id: "audit",
          title: "AUDIT Alcohol Assessment",
          description: "WHO-developed comprehensive alcohol use disorder screening tool",
          component: AUDITAssessment,
          time: "3-4 minutes",
          type: "Clinical Standard"
        },
        {
          id: "cage",
          title: "CAGE Alcohol Questionnaire",
          description: "Brief and effective 4-question alcohol screening tool",
          component: CAGEQuestionnaire,
          time: "1-2 minutes",
          type: "Quick Screen"
        }
      ]
    },
    {
      title: "Eating & Body Image",
      icon: Apple,
      color: "emerald",
      assessments: [
        {
          id: "scoff",
          title: "SCOFF Eating Disorder Screen",
          description: "Simple but effective 5-question eating disorder screening tool",
          component: SCOFF_EatingDisorder,
          time: "1-2 minutes",
          type: "Quick Screen"
        }
      ]
    },
    {
      title: "Recovery & Goal Setting",
      icon: Target,
      color: "teal",
      assessments: [
        {
          id: "habit-tracker",
          title: "Habit Loop Tracker",
          description: "Behavioral analysis tool for understanding and changing habits",
          component: HabitLoopTracker,
          time: "5-7 minutes",
          type: "Behavioral"
        },
        {
          id: "ras",
          title: "Recovery Assessment Scale",
          description: "Measures recovery orientation and personal empowerment",
          component: RASAssessment,
          time: "4-5 minutes",
          type: "Recovery-Focused"
        },
        {
          id: "ors",
          title: "Outcome Rating Scale",
          description: "Brief measure of life functioning and well-being",
          component: ORSAssessment,
          time: "1-2 minutes",
          type: "Outcome Measure"
        },
        {
          id: "stages-of-change",
          title: "Stages of Change Assessment",
          description: "Identifies your readiness and motivation for behavioral change",
          component: StagesOfChangeAssessment,
          time: "4-6 minutes",
          type: "Change-Focused"
        },
        {
          id: "smart-goals",
          title: "SMART Goals Framework",
          description: "Interactive tool for setting and tracking specific, achievable goals",
          component: SMARTGoalsFramework,
          time: "10-15 minutes",
          type: "Goal-Setting"
        }
      ]
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "bg-blue-50 border-blue-200 text-blue-700",
      orange: "bg-orange-50 border-orange-200 text-orange-700",
      red: "bg-red-50 border-red-200 text-red-700",
      purple: "bg-purple-50 border-purple-200 text-purple-700",
      indigo: "bg-indigo-50 border-indigo-200 text-indigo-700",
      green: "bg-green-50 border-green-200 text-green-700",
      pink: "bg-pink-50 border-pink-200 text-pink-700",
      amber: "bg-amber-50 border-amber-200 text-amber-700",
      emerald: "bg-emerald-50 border-emerald-200 text-emerald-700",
      teal: "bg-teal-50 border-teal-200 text-teal-700"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const getTypeColor = (type: string) => {
    const typeColors = {
      "Clinical Standard": "bg-blue-100 text-blue-800",
      "Quick Screen": "bg-green-100 text-green-800",
      "Comprehensive": "bg-purple-100 text-purple-800",
      "Specialized": "bg-orange-100 text-orange-800",
      "Behavioral": "bg-teal-100 text-teal-800",
      "Recovery-Focused": "bg-indigo-100 text-indigo-800",
      "Outcome Measure": "bg-pink-100 text-pink-800",
      "Change-Focused": "bg-amber-100 text-amber-800",
      "Goal-Setting": "bg-emerald-100 text-emerald-800"
    };
    return typeColors[type as keyof typeof typeColors] || typeColors["Clinical Standard"];
  };

  const totalAssessments = assessmentCategories.reduce((total, category) => total + category.assessments.length, 0);

  if (selectedAssessment) {
    const assessment = assessmentCategories
      .flatMap(category => category.assessments)
      .find(a => a.id === selectedAssessment);
    
    if (assessment) {
      const AssessmentComponent = assessment.component;
      return (
        <Layout>
          <section className="py-8 bg-gradient-to-b from-sage-50 to-white min-h-screen">
            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
              <div className="mb-8 text-center">
                <Button 
                  variant="outline" 
                  onClick={() => setSelectedAssessment(null)}
                  className="mb-4"
                >
                  ← Back to All Assessments
                </Button>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{assessment.title}</h1>
                <p className="text-gray-600">{assessment.description}</p>
              </div>
              
              <div className="max-w-6xl mx-auto">
                <AssessmentComponent />
              </div>
            </div>
          </section>
        </Layout>
      );
    }
  }

  return (
    <Layout>
      <section className="py-16 bg-gradient-to-b from-sage-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Validated Mental Health Assessments
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-4">
              A comprehensive collection of <strong>{totalAssessments} clinically-validated assessment tools</strong> to help you understand your mental health. 
              All assessments are built directly into our platform and provide immediate, detailed results.
            </p>
            <div className="flex justify-center items-center space-x-6 text-sm text-gray-500">
              <span>✓ Evidence-Based Tools</span>
              <span>✓ Immediate Results</span>
              <span>✓ Professional-Grade</span>
              <span>✓ Completely Private</span>
            </div>
          </div>

          <div className="max-w-5xl mx-auto mb-12">
            <Card className="border-sage-200 bg-sage-50">
              <CardContent className="p-6">
                <div className="flex items-start">
                  <AlertCircle className="h-6 w-6 text-sage-600 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Important Disclaimer</h3>
                    <p className="text-gray-700">
                      These scientifically-validated assessment tools are provided for educational and self-awareness purposes. 
                      Results are not diagnostic and should be discussed with a qualified mental health professional for proper 
                      interpretation and treatment planning.
                    </p>
                    <p className="text-gray-700 mt-2">
                      <strong>Crisis Support:</strong> If you're experiencing a mental health emergency, please call 988 (Suicide & Crisis Lifeline) or go to your nearest emergency room.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-12">
            {assessmentCategories.map((category) => (
              <div key={category.title} className="max-w-6xl mx-auto">
                <div className="flex items-center mb-6">
                  <div className={`p-3 rounded-lg ${getColorClasses(category.color)} mr-4`}>
                    <category.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{category.title}</h2>
                    <p className="text-gray-600">{category.assessments.length} Assessment{category.assessments.length !== 1 ? 's' : ''}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.assessments.map((assessment) => (
                    <Card 
                      key={assessment.id} 
                      className="border-sage-200 hover:shadow-lg transition-all duration-300 cursor-pointer group"
                      onClick={() => setSelectedAssessment(assessment.id)}
                    >
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(assessment.type)}`}>
                            {assessment.type}
                          </span>
                          <span className="text-sm text-gray-500">{assessment.time}</span>
                        </div>
                        
                        <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-sage-700 transition-colors">
                          {assessment.title}
                        </h3>
                        <p className="text-gray-700 text-sm mb-4 line-clamp-3">
                          {assessment.description}
                        </p>
                        
                        <Button 
                          className="w-full bg-sage-600 hover:bg-sage-700 group-hover:bg-sage-700 transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedAssessment(assessment.id);
                          }}
                        >
                          Start Assessment
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-5xl mx-auto mt-16 mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Understanding Your Results</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-sage-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">What These Assessments Measure</h3>
                  <p className="text-gray-700 mb-4">
                    Each assessment uses clinically-validated questions and scoring methods developed by mental health researchers. 
                    They measure specific symptoms, behaviors, or psychological constructs with established reliability and validity.
                  </p>
                  <p className="text-gray-700">
                    Results provide valuable self-awareness and can help guide conversations with mental health professionals, 
                    but they are not substitutes for clinical diagnosis or treatment.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-sage-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Next Steps After Assessment</h3>
                  <ul className="list-disc pl-5 space-y-2 text-gray-700">
                    <li>Review your results thoughtfully and consider patterns over time</li>
                    <li>Share results with a mental health professional for proper interpretation</li>
                    <li>Use insights to develop personalized coping strategies</li>
                    <li>Remember that seeking help is a sign of strength and self-care</li>
                    <li>Consider retaking assessments periodically to track changes</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="bg-sage-50 p-8 rounded-lg max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Ready for Professional Support?</h3>
            <p className="text-lg text-gray-700 mb-6">
              These assessments are excellent tools for self-understanding, but working with a mental health professional 
              provides personalized guidance, proper diagnosis, and effective treatment planning. I'm here to help you 
              interpret your results and develop a path forward.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AppointmentWidget />
              <Button asChild className="bg-sage-600 hover:bg-sage-700 h-11 min-w-[180px]">
                <Link href="/#contact">
                  Contact Me
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

