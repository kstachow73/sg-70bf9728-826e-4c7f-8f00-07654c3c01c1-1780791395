
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ClientOnly from "@/components/ClientOnly";

export default function Hero() {
  return (
    <ClientOnly>
      <section className="bg-gradient-to-b from-amber-50 to-white py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <div className="inline-block bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium mb-4">
                Licensed Mental Health Therapy in Grand Blanc, MI
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                Begin Your Journey to <span className="text-amber-600">Mental Wellness</span>
              </h1>
              
              <p className="text-lg text-gray-600 mb-6 max-w-xl mx-auto lg:mx-0">
                Professional, compassionate therapy services tailored to your unique needs. 
                Specializing in depression, anxiety, and LGBTQ+ affirming care.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-8">
                <Button asChild className="bg-amber-500 hover:bg-amber-600 text-white h-10 px-5 text-sm gap-2">
                  <Link href="/new-clients">
                    <Calendar className="h-4 w-4" />
                    <span>Schedule Appointment</span>
                  </Link>
                </Button>
                
                <Button asChild variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-50 h-10 px-5 text-sm gap-2">
                  <Link href="/services">
                    <span>Explore Services</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
              
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-amber-100">
                      <div className="w-full h-full bg-amber-200 flex items-center justify-center text-amber-700 font-bold text-xs">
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
            
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
              <div className="relative max-w-md">
                <div className="absolute -inset-2 bg-amber-200 rounded-lg blur-xl opacity-20"></div>
                <div className="relative bg-white rounded-lg shadow-md overflow-hidden border border-amber-100">
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/2">
                      <div className="relative h-64 md:h-full">
                        <Image
                          src="/portrait-bottom-right-maspdqw7.png"
                          alt="Kevin B. Stachowiak, MSW, LMSW"
                          fill
                          className="object-cover"
                          priority
                        />
                      </div>
                    </div>
                    <div className="md:w-1/2 p-5">
                      <h2 className="text-xl font-bold text-gray-900 mb-1">Kevin B. Stachowiak, MSW, LMSW</h2>
                      <p className="text-sm text-gray-600 mb-3">Licensed Masters Social Worker</p>
                      <p className="text-sm text-gray-700">
                        "My goal is to create a safe, affirming space where you can explore challenges, 
                        develop coping skills, and work toward positive change in your life."
                      </p>
                      
                      <div className="mt-4 flex flex-wrap gap-3">
                        <div className="flex items-center gap-2 bg-green-50 px-3 py-1.5 rounded-md">
                          <div className="bg-green-100 rounded-full p-1">
                            <svg className="h-3 w-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="text-xs font-medium text-green-800">HIPAA Compliant</span>
                        </div>
                        
                        <div className="flex items-center gap-2 bg-blue-50 px-3 py-1.5 rounded-md">
                          <div className="bg-blue-100 rounded-full p-1">
                            <svg className="h-3 w-3 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                          </div>
                          <span className="text-xs font-medium text-blue-800">Insurance Accepted</span>
                        </div>
                      </div>
                    </div>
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
