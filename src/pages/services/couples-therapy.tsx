
import Head from "next/head";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Heart, Users, MessageCircle, CheckCircle, ArrowRight, Calendar, Phone, Star } from "lucide-react";
import { ServiceData } from "@/types/schema";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

export default function CouplesTherapyPage() {
  const serviceSchema: ServiceData = {
    "@type": "Service",
    name: "Couples Therapy & Relationship Counseling",
    provider: {
      "@type": "Person",
      name: "Kevin B. Stachowiak"
    },
    description: "Professional couples therapy and relationship counseling in Grand Blanc, Michigan. Helping couples improve communication, resolve conflicts, and strengthen their relationship bonds.",
    audience: "Couples, married partners, dating relationships",
    serviceType: "Mental Health Therapy",
    areaServed: "Grand Blanc, Michigan and surrounding areas"
  };

  const approaches = [
    {
      icon: <MessageCircle className="h-8 w-8 text-sage-600" />,
      title: "Communication Skills",
      description: "Learn effective communication techniques to express needs, listen actively, and resolve misunderstandings constructively."
    },
    {
      icon: <Heart className="h-8 w-8 text-sage-600" />,
      title: "Emotional Connection",
      description: "Rebuild intimacy and emotional bonds through understanding each other's love languages and attachment styles."
    },
    {
      icon: <Users className="h-8 w-8 text-sage-600" />,
      title: "Conflict Resolution",
      description: "Develop healthy ways to navigate disagreements and find solutions that work for both partners."
    }
  ];

  const commonIssues = [
    "Communication problems and misunderstandings",
    "Trust issues and rebuilding after betrayal",
    "Intimacy and sexual concerns",
    "Financial stress and disagreements",
    "Parenting conflicts and blended family challenges",
    "Work-life balance and time management",
    "Extended family and boundary issues",
    "Life transitions and major changes",
    "Addiction and recovery support",
    "Pre-marital counseling and preparation"
  ];

  const therapyBenefits = [
    {
      title: "Improved Communication",
      description: "Learn to express feelings and needs clearly while listening with empathy and understanding."
    },
    {
      title: "Stronger Connection",
      description: "Rebuild emotional and physical intimacy through deeper understanding and appreciation."
    },
    {
      title: "Conflict Resolution Skills",
      description: "Develop healthy ways to handle disagreements and find mutually satisfying solutions."
    },
    {
      title: "Individual Growth",
      description: "Each partner grows personally while strengthening the relationship as a whole."
    }
  ];

  return (
    <Layout>
      <Head>
        <title>Couples Therapy & Relationship Counseling | A Healthier You Counseling Center</title>
        <meta 
          name="description" 
          content="Professional couples therapy and relationship counseling in Grand Blanc, MI. Kevin B. Stachowiak, LMSW helps couples improve communication, resolve conflicts, and strengthen relationships."
        />
        <meta 
          name="keywords" 
          content="couples therapy Grand Blanc MI, relationship counseling Michigan, marriage counseling, couples communication, relationship problems, pre-marital counseling"
        />
      </Head>

      <SchemaMarkup type="Service" data={serviceSchema} />

      <main className="pt-32">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-sage-50 to-white py-20">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
            <div className="text-center mb-12">
              <div className="inline-flex items-center bg-sage-100 text-sage-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Star className="h-4 w-4 mr-2" />
                Relationship & Couples Specialist
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Couples Therapy & Relationship Counseling
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Strengthen your relationship through improved communication, deeper understanding, 
                and effective conflict resolution. I provide a safe space for couples to reconnect 
                and build a stronger foundation together.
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

        {/* What is Couples Therapy */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  What is Couples Therapy?
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Couples therapy is a collaborative process where both partners work together 
                  with a trained therapist to improve their relationship. It's a safe space to 
                  explore challenges, enhance communication, and develop stronger bonds.
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Whether you're facing specific challenges or simply want to strengthen your 
                  relationship, couples therapy provides tools and insights to help you build 
                  a more fulfilling partnership.
                </p>
                <Button asChild variant="outline" className="border-sage-300 text-sage-700 hover:bg-sage-50">
                  <Link href="/about">
                    Learn About My Approach
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </div>
              <div className="bg-sage-50 p-8 rounded-xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Benefits of Couples Therapy</h3>
                <div className="space-y-6">
                  {therapyBenefits.map((benefit, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="bg-white p-2 rounded-lg shadow-sm">
                        <Heart className="h-5 w-5 text-sage-600" />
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

        {/* Therapeutic Approaches */}
        <section className="py-20 bg-sage-50">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                My Approach to Couples Therapy
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                I use evidence-based techniques tailored to each couple's unique needs and relationship dynamics.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {approaches.map((approach, index) => (
                <Card key={index} className="border-sage-200 bg-white hover:shadow-lg transition-shadow">
                  <CardContent className="p-8 text-center">
                    <div className="bg-sage-100 p-3 rounded-lg w-fit mx-auto mb-6">
                      {approach.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{approach.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{approach.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Common Issues */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Common Relationship Challenges
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Every relationship faces challenges. Here are some common issues that couples therapy can help address.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {commonIssues.map((issue, index) => (
                <div key={index} className="flex items-center space-x-3 bg-sage-50 p-4 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-sage-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{issue}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What to Expect */}
        <section className="py-20 bg-sage-50">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                What to Expect in Couples Therapy
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Understanding the therapy process can help you feel more comfortable and prepared for your journey together.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-sage-200">
                <CardContent className="p-8 text-center">
                  <div className="bg-sage-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-sage-600">1</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Initial Assessment</h3>
                  <p className="text-gray-600">
                    We'll explore your relationship history, current challenges, and goals for therapy together.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-sage-200">
                <CardContent className="p-8 text-center">
                  <div className="bg-sage-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-sage-600">2</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Skill Building</h3>
                  <p className="text-gray-600">
                    Learn practical communication and conflict resolution skills you can use immediately.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-sage-200">
                <CardContent className="p-8 text-center">
                  <div className="bg-sage-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-sage-600">3</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Ongoing Growth</h3>
                  <p className="text-gray-600">
                    Continue developing your relationship with regular sessions and homework exercises.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Individual vs Couples Sessions */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="bg-sage-50 p-8 rounded-xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Individual Sessions</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Sometimes individual sessions can be beneficial as part of couples therapy. 
                  These sessions allow each partner to:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-sage-600 mt-1 flex-shrink-0 mr-3" />
                    <span className="text-gray-700">Explore personal issues affecting the relationship</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-sage-600 mt-1 flex-shrink-0 mr-3" />
                    <span className="text-gray-700">Process emotions in a safe space</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-sage-600 mt-1 flex-shrink-0 mr-3" />
                    <span className="text-gray-700">Develop personal coping strategies</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-sage-600 mt-1 flex-shrink-0 mr-3" />
                    <span className="text-gray-700">Work on individual growth goals</span>
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Flexible Therapy Format
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Couples therapy can include both joint sessions and individual sessions as needed. 
                  This flexible approach allows us to address both relationship dynamics and 
                  individual concerns that may be impacting your partnership.
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  All sessions maintain strict confidentiality, and any information shared in 
                  individual sessions will only be discussed in joint sessions with explicit permission.
                </p>
                <Button asChild variant="outline" className="border-sage-300 text-sage-700 hover:bg-sage-50">
                  <Link href="/services/individual-therapy">
                    Learn About Individual Therapy
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-sage-600">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Strengthen Your Relationship?
            </h2>
            <p className="text-xl text-sage-100 mb-8 max-w-2xl mx-auto">
              Taking the step to seek couples therapy shows your commitment to your relationship. 
              Let's work together to build the strong, healthy partnership you both deserve.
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
                  Schedule Consultation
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
