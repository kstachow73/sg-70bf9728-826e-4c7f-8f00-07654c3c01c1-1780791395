
import { Button } from "@/components/ui/button";
import Link from "next/link";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-amber-50 to-white py-20 md:py-28 lg:py-32">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Your Journey to<br />
              <span className="text-amber-600">Mental Health</span>
              <span className="text-gray-900"> Begins Here</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto lg:mx-0">
              Specialized therapy for depression, anxiety, and other mental health concerns in Grand Blanc, Michigan. Compassionate, evidence-based care tailored to your unique needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <div className="inline-block">
                <AppointmentWidget />
              </div>
              <Button asChild size="lg" variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-50 text-lg h-11 min-w-[180px]">
                <Link href="#services">
                  Explore Services
                </Link>
              </Button>
            </div>
            <div className="mt-6 flex items-center justify-center lg:justify-start">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-amber-100 border-2 border-white flex items-center justify-center text-xs font-medium text-amber-700">
                    {i}
                  </div>
                ))}
              </div>
              <p className="ml-3 text-gray-600">
                <span className="font-medium">200+ clients</span> helped in the last year
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="bg-white rounded-lg shadow-xl p-8 border border-amber-100">
              <div className="text-center mb-6">
                <div className="inline-block bg-amber-100 p-3 rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Kevin B. Stachowiak, MSW, LMSW</h2>
                <p className="text-gray-700">Licensed Master Social Worker</p>
              </div>
              <div className="space-y-4">
                <div className="bg-amber-50 p-4 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-2">How I Can Help You:</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <svg className="h-5 w-5 text-amber-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Manage Depression & Anxiety</span>
                    </li>
                    <li className="flex items-center">
                      <svg className="h-5 w-5 text-amber-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Navigate Life Transitions</span>
                    </li>
                    <li className="flex items-center">
                      <svg className="h-5 w-5 text-amber-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Improve Relationships</span>
                    </li>
                    <li className="flex items-center">
                      <svg className="h-5 w-5 text-amber-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Develop Healthy Coping Skills</span>
                    </li>
                  </ul>
                </div>
                <div className="text-center">
                  <AppointmentWidget />
                </div>
              </div>
            </div>
            <div className="absolute -z-10 top-6 left-6 right-6 bottom-6 bg-amber-200 rounded-lg"></div>
          </div>
        </div>
      </div>
      
      {/* Trust indicators */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] mt-12">
        <div className="flex flex-wrap justify-center items-center gap-8 opacity-80">
          <div className="text-center">
            <p className="text-sm text-gray-500 font-medium mb-2">Member of</p>
            <p className="text-gray-700 font-semibold">National Association of Social Workers</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-500 font-medium mb-2">Featured on</p>
            <p className="text-gray-700 font-semibold">Psychology Today</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-500 font-medium mb-2">Verified by</p>
            <p className="text-gray-700 font-semibold">TherapyDen</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-500 font-medium mb-2">Secure & Confidential</p>
            <p className="text-gray-700 font-semibold">HIPAA Compliant</p>
          </div>
        </div>
      </div>
    </section>
  );
}
