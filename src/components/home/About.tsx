
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function About() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Our Practice</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A Healthier You Counseling Center provides compassionate mental health services in Grand Blanc, Michigan.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Approach to Therapy</h3>
            <p className="text-gray-600 mb-4">
              At A Healthier You Counseling Center, we believe in a holistic approach to mental health that addresses the whole person—mind, body, and spirit. Our therapy services are tailored to your unique needs and goals.
            </p>
            <p className="text-gray-600 mb-6">
              We create a safe, supportive environment where you can explore challenges, develop coping skills, and work toward positive change. Our evidence-based approaches include Cognitive Behavioral Therapy (CBT), Acceptance and Commitment Therapy (ACT), and mindfulness practices.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-amber-100 p-2 rounded-full mt-1 mr-4">
                  <svg className="h-5 w-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Personalized Care</h4>
                  <p className="text-gray-600 text-sm">
                    Therapy tailored to your unique needs, goals, and preferences.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-amber-100 p-2 rounded-full mt-1 mr-4">
                  <svg className="h-5 w-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Evidence-Based Methods</h4>
                  <p className="text-gray-600 text-sm">
                    Using proven therapeutic techniques backed by research.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-amber-100 p-2 rounded-full mt-1 mr-4">
                  <svg className="h-5 w-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Affirming Environment</h4>
                  <p className="text-gray-600 text-sm">
                    Creating a safe space for all identities and backgrounds.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <Button 
                asChild 
                variant="outline" 
                className="border-amber-300 text-amber-700 hover:bg-amber-50 gap-2"
              >
                <Link href="/about">
                  <span>Learn More About Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative max-w-md">
              <div className="absolute -inset-4 bg-amber-100 rounded-lg blur-3xl opacity-20"></div>
              <div className="relative">
                <div className="bg-white rounded-lg shadow-md overflow-hidden border border-amber-100">
                  <Image
                    src="/portrait-bottom-right-maspdqw7.png"
                    alt="A Healthier You Counseling Center"
                    width={500}
                    height={375}
                    className="w-full h-auto object-cover rounded-lg"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Our Mission</h3>
                    <p className="text-gray-600 mb-4">
                      To empower individuals to thrive, not just survive, by providing compassionate, effective mental health care that honors each person's unique journey.
                    </p>
                    <div className="flex items-center text-sm text-gray-500">
                      <span className="font-medium">Serving Grand Blanc and surrounding areas</span>
                    </div>
                  </div>
                </div>
                
                <div className="absolute -bottom-4 -right-4 bg-white rounded-lg shadow-md p-4 border border-amber-100 max-w-[200px]">
                  <div className="flex items-center gap-3">
                    <div className="bg-amber-100 p-2 rounded-full flex-shrink-0">
                      <svg className="h-5 w-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </div>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium text-gray-900">10+ Years</span> of experience in mental health services
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
