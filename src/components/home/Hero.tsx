
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ClientOnly from "@/components/ClientOnly";

export default function Hero() {
  return (
    <ClientOnly>
      <section className="relative bg-gradient-to-b from-amber-50 to-white py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/subtle-pattern.png')] opacity-5 z-0"></div>
        
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px] relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-block bg-amber-100 text-amber-800 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                Licensed Mental Health Therapy in Grand Blanc, MI
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Begin Your Journey to <span className="text-amber-600">Mental Wellness</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                Professional, compassionate therapy services tailored to your unique needs. 
                Specializing in depression, anxiety, and LGBTQ+ affirming care.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button asChild className="bg-amber-500 hover:bg-amber-600 text-white h-12 px-6 text-base gap-2 rounded-md shadow-md">
                  <Link href="/new-clients">
                    <Calendar className="h-5 w-5" />
                    <span>Schedule Appointment</span>
                  </Link>
                </Button>
                
                <Button asChild variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-50 h-12 px-6 text-base gap-2 rounded-md">
                  <Link href="/services">
                    <span>Explore Services</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
              </div>
              
              <div className="mt-10 flex items-center justify-center lg:justify-start gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-amber-100">
                      <div className="w-full h-full bg-amber-200 flex items-center justify-center text-amber-700 font-bold">
                        {String.fromCharCode(64 + i)}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="text-sm text-gray-600">
                  <span className="font-medium">Trusted by clients</span> • Insurance Accepted
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-amber-200 rounded-full blur-3xl opacity-20 animate-pulse"></div>
              <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden border border-amber-100">
                <div className="aspect-[4/3] relative">
                  <Image
                    src="/portrait-bottom-right-maspdqw7.png"
                    alt="Kevin B. Stachowiak, MSW, LMSW - Licensed Therapist"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="p-6 bg-white">
                  <h2 className="text-xl font-bold text-gray-900 mb-1">Kevin B. Stachowiak, MSW, LMSW</h2>
                  <p className="text-gray-600 mb-4">Licensed Masters Social Worker</p>
                  <p className="text-gray-700">
                    "My goal is to create a safe, affirming space where you can explore challenges, 
                    develop coping skills, and work toward positive change in your life."
                  </p>
                </div>
              </div>
              
              <div className="absolute top-4 -right-4 bg-white rounded-lg shadow-lg p-4 border border-amber-100">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 rounded-full p-2">
                    <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">HIPAA Compliant</p>
                    <p className="text-xs text-gray-500">Your privacy is protected</p>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-white rounded-lg shadow-lg p-4 border border-amber-100">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 rounded-full p-2">
                    <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Insurance Accepted</p>
                    <p className="text-xs text-gray-500">Most major plans covered</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </ClientOnly>
  );
}
