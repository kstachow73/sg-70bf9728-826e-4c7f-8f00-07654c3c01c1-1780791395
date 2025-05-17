
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import Link from "next/link";
import Image from "next/image";

export default function AboutPage() {
  return (
    <Layout>
      <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">My Therapeutic Approach</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Learn about how I work with clients and what you can expect from our therapeutic relationship.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">A Collaborative, Strengths-Based Approach</h2>
              <p className="text-lg text-gray-700 mb-4">
                I believe that effective therapy begins with a strong therapeutic relationship built on trust, empathy, and mutual respect. My approach is collaborative and strengths-based, recognizing that you are the expert on your own life while I bring expertise in therapeutic techniques and processes.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Rather than focusing solely on problems or pathology, I help you identify and build upon your existing strengths and resources. Together, we'll work to develop new skills and perspectives that support your goals for healing and growth.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                I view therapy as a partnership where we work together to understand your challenges, identify patterns that may be holding you back, and develop practical strategies for positive change. My role is to provide guidance, support, and evidence-based tools while respecting your autonomy and unique life experiences.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md border border-amber-100">
              <div className="bg-amber-50 p-6 rounded-lg mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">My Core Values as a Therapist</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-3 text-xl">✓</span>
                    <span className="text-gray-700"><strong>Compassion</strong> - Creating a non-judgmental space where you feel truly heard and understood</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-3 text-xl">✓</span>
                    <span className="text-gray-700"><strong>Collaboration</strong> - Working together as partners in your healing journey</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-3 text-xl">✓</span>
                    <span className="text-gray-700"><strong>Evidence-Based Practice</strong> - Using therapeutic approaches supported by research</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-3 text-xl">✓</span>
                    <span className="text-gray-700"><strong>Holistic Perspective</strong> - Addressing the whole person, not just symptoms</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-3 text-xl">✓</span>
                    <span className="text-gray-700"><strong>Empowerment</strong> - Building skills for lasting change beyond therapy</span>
                  </li>
                </ul>
              </div>
              <div className="text-center">
                <AppointmentWidget />
              </div>
            </div>
          </div>

          <div className="mb-16">
            <Card className="border-amber-200 overflow-hidden">
              <CardContent className="p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Therapeutic Methods I Use</h2>
                <p className="text-lg text-gray-700 mb-6">
                  I draw from several evidence-based approaches, tailoring my methods to meet your specific needs and goals. Some of the primary therapeutic approaches I integrate include:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-amber-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Cognitive Behavioral Therapy (CBT)</h3>
                    <p className="text-gray-700">
                      CBT helps identify and change negative thought patterns that influence emotions and behaviors. This approach is particularly effective for depression, anxiety, and stress management, providing practical tools to challenge unhelpful thoughts and develop healthier perspectives.
                    </p>
                  </div>
                  <div className="bg-amber-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Mindfulness-Based Approaches</h3>
                    <p className="text-gray-700">
                      Mindfulness techniques help develop awareness of thoughts, feelings, and sensations without judgment. These practices enhance emotional regulation, reduce stress, and increase self-awareness, creating space between triggers and reactions.
                    </p>
                  </div>
                  <div className="bg-amber-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Solution-Focused Brief Therapy</h3>
                    <p className="text-gray-700">
                      This approach focuses on solutions rather than problems, identifying what's working and building on those strengths. It's goal-oriented and emphasizes creating concrete, meaningful change in the present and future rather than analyzing the past.
                    </p>
                  </div>
                  <div className="bg-amber-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Motivational Interviewing</h3>
                    <p className="text-gray-700">
                      This collaborative method helps explore and resolve ambivalence about change. It's particularly helpful when you know you need to make changes but feel uncertain or conflicted about moving forward.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">What You Can Expect in Therapy</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-amber-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">The First Session</h3>
                  <p className="text-gray-700 mb-4">
                    Our initial session focuses on getting to know each other and understanding what brings you to therapy. I'll ask questions about your current challenges, history, and goals. This helps us develop a clear picture of your needs and how we might work together.
                  </p>
                  <p className="text-gray-700">
                    This is also your opportunity to ask questions and determine if my approach feels right for you. Building a comfortable therapeutic relationship is essential for effective therapy.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-amber-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Ongoing Sessions</h3>
                  <p className="text-gray-700 mb-4">
                    Regular sessions typically last 50 minutes and are scheduled weekly or biweekly, depending on your needs. Each session builds on our previous work together, addressing immediate concerns while working toward your longer-term goals.
                  </p>
                  <p className="text-gray-700">
                    I may suggest exercises or practices to try between sessions, as the work you do outside our sessions is often just as important as the time we spend together.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-amber-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">The Therapeutic Journey</h3>
                  <p className="text-gray-700 mb-4">
                    Therapy is a process that unfolds over time. Some changes may happen quickly, while others require more sustained work. We'll regularly review your progress and adjust our approach as needed.
                  </p>
                  <p className="text-gray-700">
                    My goal is to help you develop the insights and skills you need to navigate life's challenges independently. As you progress, we may reduce the frequency of sessions and eventually conclude therapy when you feel ready.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="mb-16">
            <Card className="border-amber-200 bg-amber-50">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="md:w-1/3">
                    <div className="bg-white p-6 rounded-full inline-block">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="md:w-2/3">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">My Professional Background</h2>
                    <p className="text-lg text-gray-700 mb-4">
                      As a Licensed Master Social Worker (LMSW), I've received specialized training in mental health treatment with a focus on depression and anxiety. My education and clinical experience have equipped me with the knowledge and skills to provide effective, evidence-based therapy.
                    </p>
                    <p className="text-lg text-gray-700">
                      I'm committed to ongoing professional development and regularly participate in continuing education to stay current with the latest research and therapeutic approaches. This ensures I can offer you the most effective strategies for addressing your unique concerns.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="bg-white p-8 rounded-lg border border-amber-200 max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Ready to Take the First Step?</h3>
            <p className="text-lg text-gray-700 mb-6">
              I'm here to support you on your journey toward healing and growth. Reaching out for help is a sign of strength, not weakness. If my approach resonates with you, I invite you to schedule a consultation so we can discuss how I might help with your specific situation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AppointmentWidget />
              <Button asChild className="bg-amber-600 hover:bg-amber-700 h-11 min-w-[180px]">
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
