import Head from "next/head";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Heart, Clock, Users, CheckCircle, ArrowRight, Calendar, Phone } from "lucide-react";

export default function IndividualTherapyPage() {
  const benefits = [
    {
      icon: <Heart className="h-6 w-6 text-sage-600" />,
      title: "Personalized Care",
      description: "One-on-one sessions tailored specifically to your unique needs and goals"
    },
    {
      icon: <Clock className="h-6 w-6 text-sage-600" />,
      title: "Flexible Scheduling",
      description: "Convenient appointment times that work with your busy lifestyle"
    },
    {
      icon: <Users className="h-6 w-6 text-sage-600" />,
      title: "Safe Environment",
      description: "A confidential, non-judgmental space to explore your thoughts and feelings"
    }
  ];

  const approaches = [
    "Cognitive Behavioral Therapy (CBT)",
    "Mindfulness-Based Interventions",
    "Solution-Focused Brief Therapy",
    "Trauma-Informed Care",
    "Acceptance and Commitment Therapy (ACT)",
    "Dialectical Behavior Therapy (DBT) Skills"
  ];

  const commonConcerns = [
    "Life transitions and major changes",
    "Relationship difficulties",
    "Grief and loss",
    "Work-related stress",
    "Self-esteem and confidence issues",
    "Identity exploration",
    "Trauma recovery",
    "Personal growth and development"
  ];

  return (
    <Layout>
      <Head>
        <title>Individual Therapy | A Healthier You Counseling Center</title>
        <meta 
          name="description" 
          content="Personalized individual therapy sessions with Kevin B. Stachowiak, LMSW in Grand Blanc, MI. One-on-one counseling for life transitions, relationships, grief, trauma, and personal growth."
        />
        <meta 
          name="keywords" 
          content="individual therapy Grand Blanc MI, one-on-one counseling, personal therapy, life transitions therapy, relationship counseling, grief counseling, trauma therapy"
        />
      </Head>

      <main className="pt-32">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-sage-50 to-white py-20">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Individual Therapy
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Personalized one-on-one therapy sessions designed to help you navigate life's challenges, 
                build resilience, and achieve your personal goals in a safe, supportive environment.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild 
                size="lg" 
                className="bg-sage-600 hover:bg-sage-700 text-white h-14 px-8"
              >
                <Link href="https://ahealthieryoucounselingcenter.clientsecure.me" target="_blank">
                  <Calendar className="h-5 w-5 mr-2" />
                  Schedule Consultation
                </Link>
              </Button>
              <Button 
                asChild 
                variant="outline" 
                size="lg" 
                className="border-sage-300 text-sage-700 hover:bg-sage-50 h-14 px-8"
              >
                <Link href="tel:8662272708">
                  <Phone className="h-5 w-5 mr-2" />
                  Call (866) 227-2708
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* What is Individual Therapy */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  What is Individual Therapy?
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Individual therapy is a collaborative process between you and your therapist, 
                  focused on helping you understand yourself better, develop coping strategies, 
                  and create positive changes in your life.
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  In our sessions, you'll have a dedicated space to explore your thoughts, 
                  feelings, and experiences without judgment. Together, we'll work toward 
                  your personal goals and help you build the skills needed for lasting change.
                </p>
                <Button asChild variant="outline" className="border-sage-300 text-sage-700 hover:bg-sage-50">
                  <Link href="/about">
                    Learn About My Approach
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </div>
              <div className="bg-sage-50 p-8 rounded-xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Benefits of Individual Therapy</h3>
                <div className="space-y-6">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="bg-white p-2 rounded-lg shadow-sm">
                        {benefit.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">{benefit.title}</h4>
                        <p className="text-gray-600">{benefit.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Common Concerns */}
        <section className="py-20 bg-sage-50">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Common Concerns I Help With
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Individual therapy can be beneficial for a wide range of life challenges and personal growth goals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {commonConcerns.map((concern, index) => (
                <div key={index} className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-sm">
                  <CheckCircle className="h-5 w-5 text-sage-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{concern}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Therapeutic Approaches */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                My Therapeutic Approaches
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                I use evidence-based therapeutic approaches tailored to your specific needs and preferences.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {approaches.map((approach, index) => (
                <Card key={index} className="border-sage-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <h3 className="font-semibold text-gray-900">{approach}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button asChild variant="outline" className="border-sage-300 text-sage-700 hover:bg-sage-50">
                <Link href="/therapy-approaches">
                  Learn More About My Approaches
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* What to Expect */}
        <section className="py-20 bg-sage-50">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                What to Expect
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-sage-200">
                <CardContent className="p-8 text-center">
                  <div className="bg-sage-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-sage-600">1</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Initial Consultation</h3>
                  <p className="text-gray-600">
                    We'll discuss your concerns, goals, and what you hope to achieve through therapy.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-sage-200">
                <CardContent className="p-8 text-center">
                  <div className="bg-sage-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-sage-600">2</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Collaborative Planning</h3>
                  <p className="text-gray-600">
                    Together, we'll create a personalized treatment plan that aligns with your needs.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-sage-200">
                <CardContent className="p-8 text-center">
                  <div className="bg-sage-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-sage-600">3</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Ongoing Support</h3>
                  <p className="text-gray-600">
                    Regular sessions focused on progress, skill-building, and achieving your goals.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-sage-600">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-sage-100 mb-8 max-w-2xl mx-auto">
              Take the first step toward positive change. Schedule your consultation today 
              and begin working toward your personal goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild 
                size="lg" 
                variant="secondary"
                className="bg-white text-sage-600 hover:bg-sage-50 h-14 px-8"
              >
                <Link href="https://ahealthieryoucounselingcenter.clientsecure.me" target="_blank">
                  <Calendar className="h-5 w-5 mr-2" />
                  Schedule Appointment
                </Link>
              </Button>
              <Button 
                asChild 
                size="lg" 
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-sage-600 h-14 px-8"
              >
                <Link href="/new-clients">
                  New Client Information
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}