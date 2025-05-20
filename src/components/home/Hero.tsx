
"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, MapPin, Calendar, Phone } from "lucide-react";
import ClientOnlyWithFallback from "@/components/ClientOnlyWithFallback";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

export default function Hero() {
  // Use state for client-side functionality
  const [isClient, setIsClient] = useState(false);
  
  // Only run client-side code after mounting
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  // Memoize callback function to prevent unnecessary re-renders
  const handleScheduleClick = useCallback(() => {
    if (typeof window !== "undefined") {
      window.open("https://ahealthieryoucounselingcenter.clientsecure.me", "_blank", "noopener,noreferrer");
    }
  }, []);

  return (
    <section 
      className="relative overflow-hidden bg-gradient-to-b from-sage-50 to-white"
      aria-labelledby="hero-heading"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(#6d8a6d_1px,transparent_1px)] [background-size:20px_20px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px] relative z-10">
        <div className="py-12 md:py-16 lg:py-20">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center px-3 py-1 mb-6 rounded-full bg-sage-100 text-sage-700 text-sm font-medium">
                <MapPin className="h-4 w-4 mr-1" aria-hidden="true" /> 
                <span>Grand Blanc's Trusted Therapy Practice</span>
              </div>
              
              <h1 
                id="hero-heading" 
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-4 leading-tight"
              >
                Take Your First Step Toward <span className="text-sage-600 relative">
                  Healing and Growth
                  <span className="absolute bottom-0 left-0 w-full h-1 bg-sage-200 opacity-70"></span>
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-sage-700 font-semibold mb-6">
                Empowering You to Thrive, Not Just Survive
              </p>
              
              <p className="text-lg text-gray-700 mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
                Finding relief from anxiety, depression, or relationship challenges starts here. Compassionate, evidence-based therapy tailored to your unique needs in Grand Blanc, Michigan.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <ClientOnlyWithFallback
                  fallback={
                    <Button 
                      size="lg" 
                      className="bg-sage-600 hover:bg-sage-700 text-white h-12 px-6 text-base font-medium shadow-md a11y-touch-target"
                      aria-label="Schedule an appointment"
                    >
                      Schedule Consultation
                    </Button>
                  }
                >
                  <Button 
                    size="lg" 
                    className="bg-sage-600 hover:bg-sage-700 text-white h-12 px-6 text-base font-medium shadow-md transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 a11y-touch-target"
                    onClick={handleScheduleClick}
                    aria-label="Schedule an appointment"
                  >
                    <Calendar className="mr-2 h-5 w-5" aria-hidden="true" />
                    <span>Schedule Consultation</span>
                  </Button>
                </ClientOnlyWithFallback>
                
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-sage-400 text-sage-700 hover:bg-sage-50 h-12 px-6 text-base font-medium group a11y-touch-target"
                  asChild
                >
                  <Link href="/services" aria-label="Learn more about our therapy services">
                    <span>See How We Can Help</span>
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
              
              <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
                <a 
                  href="tel:+18662272708"
                  className="flex items-center px-4 py-2 rounded-full bg-white shadow-sm border border-sage-200 text-sage-700 hover:bg-sage-50 transition-colors a11y-touch-target"
                  aria-label="Call us at 866-227-2708"
                >
                  <Phone className="h-4 w-4 mr-2" aria-hidden="true" />
                  <span className="font-medium">(866) 227-2708</span>
                </a>
                
                <div className="flex items-center px-4 py-2 rounded-full bg-white shadow-sm border border-sage-200">
                  <span className="text-sm text-gray-600">
                    <span className="font-medium text-sage-700">LGBTQ+</span> Affirming Care
                  </span>
                </div>
              </div>
            </div>
            
            <div className="relative h-[400px] md:h-[450px] lg:h-[500px] rounded-xl overflow-hidden shadow-xl">
              <ClientOnlyWithFallback
                fallback={
                  <div className="w-full h-full bg-gray-200 animate-pulse" aria-label="Loading therapy office image"></div>
                }
              >
                {isClient && (
                  <Image 
                    src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                    alt="Comfortable therapy office with warm lighting and professional setting"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                )}
              </ClientOnlyWithFallback>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" aria-hidden="true"></div>
              
              {/* Floating badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-sage-200">
                <div className="flex items-center">
                  <div className="flex-shrink-0 mr-3">
                    <div className="w-12 h-12 rounded-full bg-sage-100 flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-sage-600" aria-hidden="true" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">10751 S. Saginaw Street, Suite L</p>
                    <p className="text-xs text-gray-600">Grand Blanc, MI 48439</p>
                    <a 
                      href="https://maps.google.com/?q=10751+S.+Saginaw+Street,+Suite+L,+Grand+Blanc,+MI+48439" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs text-sage-600 hover:underline mt-1 inline-block"
                      aria-label="Get directions to our office in Grand Blanc"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>
              </div>
              
              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-24 h-24" aria-hidden="true">
                <div className="absolute top-0 right-0 w-full h-full bg-sage-500 opacity-70"
                     style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}></div>
                <div className="absolute top-0 right-0 w-full h-full bg-sage-600 opacity-70"
                     style={{ clipPath: "polygon(100% 0, 30% 0, 100% 70%)" }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-16 bg-white" style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0)" }} aria-hidden="true"></div>
      <div className="absolute -bottom-12 right-0 w-48 h-48 bg-sage-100 rounded-full opacity-20 blur-3xl" aria-hidden="true"></div>
      <div className="absolute -top-12 left-0 w-64 h-64 bg-sage-200 rounded-full opacity-10 blur-3xl" aria-hidden="true"></div>
    </section>
  );
}
