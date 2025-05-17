
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, Users, Clock, Sparkles, Heart } from "lucide-react";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import Link from "next/link";
import MetaTags from "@/components/seo/MetaTags";

export default function ServicesPage() {
  return (
    <Layout>
      <MetaTags 
        title="Therapy Services | A Healthier You Counseling Center"
        description="Specialized therapy for depression, anxiety, and other mental health concerns in Grand Blanc, Michigan. Evidence-based care tailored to your unique needs."
      />
      
      <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Therapy Services</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized therapy for depression, anxiety, and other mental health concerns in Grand Blanc, Michigan. Compassionate, evidence-based care tailored to your unique needs.
            </p>
            <div className="mt-8 flex justify-center">
              <Button asChild className="mr-4">
                <Link href="/#therapist-bio">
                  Learn About Your Therapist
                </Link>
              </Button>
              <AppointmentWidget />
            </div>
          </div>

          {/* Services sections */}
          <div className="space-y-16">
            {/* Depression & Anxiety */}
            <div id="depression-anxiety" className="scroll-mt-20">
              <Card className="border-amber-200">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="bg-amber-100 p-4 rounded-full mr-6">
                      <Brain className="h-8 w-8 text-amber-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">Depression & Anxiety Treatment</h2>
                  </div>
                  <div className="space-y-4">
                    <p className="text-gray-700">
                      Depression and anxiety can make everyday life feel overwhelming. You might experience persistent sadness, worry, changes in sleep or appetite, or difficulty concentrating. These feelings can affect your relationships, work, and overall well-being.
                    </p>
                    <p className="text-gray-700">
                      At A Healthier You Counseling Center, you'll receive personalized therapy using proven approaches like Cognitive Behavioral Therapy and mindfulness techniques. Together, we'll identify triggers, develop practical coping strategies, and build resilience to help you manage symptoms effectively.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Individual Therapy */}
            <div id="individual" className="scroll-mt-20">
              <Card className="border-amber-200">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="bg-amber-100 p-4 rounded-full mr-6">
                      <Sparkles className="h-8 w-8 text-amber-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">Individual Therapy</h2>
                  </div>
                  <div className="space-y-4">
                    <p className="text-gray-700">
                      Individual therapy provides a confidential space where you can explore your thoughts, feelings, and challenges with professional guidance and support. Whether you're facing a specific issue or seeking personal growth, this one-on-one approach allows us to focus entirely on your unique situation.
                    </p>
                    <p className="text-gray-700">
                      I provide a safe, affirming space for all clients, including those from diverse backgrounds, faiths, and the LGBTQ+ community. Many clients report improved self-awareness, better relationships, enhanced coping skills, and greater overall well-being through individual therapy.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Family Therapy */}
            <div id="family" className="scroll-mt-20">
              <Card className="border-amber-200">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="bg-amber-100 p-4 rounded-full mr-6">
                      <Users className="h-8 w-8 text-amber-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">Family Therapy</h2>
                  </div>
                  <div className="space-y-4">
                    <p className="text-gray-700">
                      Family relationships can be both our greatest source of support and our greatest challenge. When communication breaks down or conflicts arise, family therapy provides a structured environment to address concerns, improve understanding, and rebuild connections.
                    </p>
                    <p className="text-gray-700">
                      In our sessions, all family members have the opportunity to express themselves and be heard. You'll learn effective communication skills, develop healthier boundaries, and work together to resolve conflicts.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Telehealth Services */}
            <div id="telehealth" className="scroll-mt-20">
              <Card className="border-amber-200">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="bg-amber-100 p-4 rounded-full mr-6">
                      <Clock className="h-8 w-8 text-amber-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">Telehealth Services</h2>
                  </div>
                  <div className="space-y-4">
                    <p className="text-gray-700">
                      Telehealth therapy offers all the benefits of in-person sessions with added flexibility and accessibility. Using secure, HIPAA-compliant video technology, you can connect with me from the comfort of your home or any private location.
                    </p>
                    <p className="text-gray-700">
                      This option eliminates travel time, transportation barriers, and scheduling constraints, making it easier to prioritize your mental health. Research shows that telehealth therapy is just as effective as in-person therapy for most conditions.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Specialized Services */}
            <div id="specialized" className="scroll-mt-20">
              <Card className="border-amber-200">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="bg-amber-100 p-4 rounded-full mr-6">
                      <Heart className="h-8 w-8 text-amber-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">Specialized Services</h2>
                  </div>
                  <div className="space-y-4">
                    <p className="text-gray-700">
                      In addition to my core services, I offer specialized care in several areas including trauma-informed therapy, grief counseling, and gender-affirming care. Each service draws on evidence-based approaches tailored to your specific situation and goals.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                      <div className="bg-amber-50 p-4 rounded-lg">
                        <h3 className="font-medium text-gray-900 mb-2">Trauma-Informed Care</h3>
                        <p className="text-sm text-gray-600">Specialized approaches for healing from past trauma and building resilience.</p>
                      </div>
                      <div className="bg-amber-50 p-4 rounded-lg">
                        <h3 className="font-medium text-gray-900 mb-2">Gender-Affirming Care</h3>
                        <p className="text-sm text-gray-600">Supportive therapy for gender exploration, including pre-surgical evaluations when appropriate.</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-16 bg-amber-50 p-8 rounded-lg max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Ready to Begin Your Healing Journey?</h3>
            <p className="text-gray-600 mb-6">
              Taking the first step can be the hardest part. I'm here to make the process as comfortable and straightforward as possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AppointmentWidget />
              <Button asChild className="bg-amber-600 hover:bg-amber-700">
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
