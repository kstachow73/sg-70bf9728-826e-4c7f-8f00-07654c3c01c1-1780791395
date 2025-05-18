
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Award, GraduationCap, Heart } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import ClientOnly from "@/components/ClientOnly";

export default function TherapistBio() {
  const [activeTab] = useState("approach");
  
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Meet Your Therapist</h2>
            
            <ClientOnly fallback={
              <div className="bg-gray-50 p-6 rounded-lg min-h-[300px] flex items-center justify-center">
                <p className="text-gray-500">Loading therapist information...</p>
              </div>
            }>
              <Tabs defaultValue={activeTab}>
                <TabsList className="grid w-full grid-cols-4 mb-8">
                  <TabsTrigger value="approach" className="text-xs md:text-sm">
                    <Heart className="h-4 w-4 mr-1 hidden md:inline" />
                    Approach
                  </TabsTrigger>
                  <TabsTrigger value="philosophy" className="text-xs md:text-sm">
                    <BookOpen className="h-4 w-4 mr-1 hidden md:inline" />
                    Philosophy
                  </TabsTrigger>
                  <TabsTrigger value="education" className="text-xs md:text-sm">
                    <GraduationCap className="h-4 w-4 mr-1 hidden md:inline" />
                    Education
                  </TabsTrigger>
                  <TabsTrigger value="credentials" className="text-xs md:text-sm">
                    <Award className="h-4 w-4 mr-1 hidden md:inline" />
                    Credentials
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="approach" className="space-y-4">
                  <p className="text-gray-700 leading-relaxed">
                    My therapeutic approach is client-centered and integrative, drawing from evidence-based practices including Cognitive Behavioral Therapy (CBT), Acceptance and Commitment Therapy (ACT), and mindfulness techniques. I believe in meeting you where you are and tailoring our work together to address your unique needs and goals.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    I create a safe, non-judgmental space where you can explore challenges, develop insights, and build practical skills for lasting change. My approach emphasizes collaboration, compassion, and empowerment.
                  </p>
                </TabsContent>
                
                <TabsContent value="philosophy" className="space-y-4">
                  <p className="text-gray-700 leading-relaxed">
                    I believe that everyone has the capacity for growth and healing. My philosophy centers on the understanding that while we cannot always control what happens to us, we can develop healthier ways of responding to life's challenges.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    I view therapy as a partnership where we work together to understand patterns that may be holding you back and develop strategies that align with your values and goals. I honor the courage it takes to seek support and am committed to walking alongside you on your journey toward greater well-being.
                  </p>
                </TabsContent>
                
                <TabsContent value="education" className="space-y-4">
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <GraduationCap className="h-5 w-5 text-amber-600 mr-2 mt-0.5" />
                      <span>Master of Social Work (MSW), University of Michigan</span>
                    </li>
                    <li className="flex items-start">
                      <GraduationCap className="h-5 w-5 text-amber-600 mr-2 mt-0.5" />
                      <span>Bachelor of Science in Psychology, Michigan State University</span>
                    </li>
                    <li className="flex items-start">
                      <Award className="h-5 w-5 text-amber-600 mr-2 mt-0.5" />
                      <span>Advanced Training in Cognitive Behavioral Therapy</span>
                    </li>
                    <li className="flex items-start">
                      <Award className="h-5 w-5 text-amber-600 mr-2 mt-0.5" />
                      <span>Certification in Trauma-Informed Care</span>
                    </li>
                  </ul>
                </TabsContent>
                
                <TabsContent value="credentials" className="space-y-4">
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <Award className="h-5 w-5 text-amber-600 mr-2 mt-0.5" />
                      <span>Licensed Master Social Worker (LMSW) in Michigan</span>
                    </li>
                    <li className="flex items-start">
                      <Award className="h-5 w-5 text-amber-600 mr-2 mt-0.5" />
                      <span>Member, National Association of Social Workers</span>
                    </li>
                    <li className="flex items-start">
                      <Award className="h-5 w-5 text-amber-600 mr-2 mt-0.5" />
                      <span>Certified Telehealth Provider</span>
                    </li>
                  </ul>
                  <p className="text-gray-700 mt-4">
                    I maintain all required continuing education to stay current with the latest research and therapeutic approaches in mental health care.
                  </p>
                </TabsContent>
              </Tabs>
            </ClientOnly>
            
            <div className="mt-8">
              <Button asChild className="mr-4">
                <Link href="/about">
                  Learn More About Me
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/#contact">
                  Schedule a Consultation
                </Link>
              </Button>
            </div>
          </div>
          
          <div className="order-1 md:order-2 flex justify-center">
            <div className="flex flex-col items-center">
              {/* Circular portrait with border */}
              <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-amber-100 shadow-lg mb-6 relative">
                <Image
                  src="/portrait-bottom-right-maspdqw7.png"
                  alt="Kevin Stachowiak, LMSW"
                  fill
                  sizes="(max-width: 768px) 100vw, 256px"
                  className="object-cover object-center"
                  priority
                />
              </div>
              
              <div className="bg-amber-50 p-6 rounded-lg text-center max-w-md">
                <h3 className="text-xl font-semibold mb-1">Kevin Stachowiak, MSW, LMSW</h3>
                <p className="text-gray-600">Licensed Master Social Worker</p>
                <p className="text-gray-600 mt-2">
                  "My goal is to help you develop the insights and skills needed to overcome challenges and create a more fulfilling life."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
