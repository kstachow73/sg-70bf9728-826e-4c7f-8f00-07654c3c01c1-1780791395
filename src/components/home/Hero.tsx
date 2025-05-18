
"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import ClientOnly from "@/components/ClientOnly";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Hero() {
  // Use state for client-side functionality
  const [mounted, setMounted] = useState(false);
  
  // Only run client-side code after mounting
  useEffect(() => {
    setMounted(true);
  }, []);
  
  const handleScheduleClick = () => {
    if (typeof window !== "undefined") {
      window.open("https://portal.monarchtherapy.com/", "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-amber-50 to-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:20px_20px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] relative z-10">
        <div className="py-16 md:py-20 lg:py-24">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center px-3 py-1 mb-6 rounded-full bg-amber-100 text-amber-800 text-sm font-medium">
                <MapPin className="h-4 w-4 mr-1" /> Grand Blanc's Trusted Therapy Practice
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-4 leading-tight">
                Take Your First Step Toward <span className="text-amber-600">Healing and Growth</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-amber-700 font-semibold mb-6">
                Empowering You to Thrive, Not Just Survive
              </p>
              
              <p className="text-lg text-gray-700 mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
                Finding relief from anxiety, depression, or relationship challenges starts here. Compassionate, evidence-based therapy tailored to your unique needs in Grand Blanc, Michigan.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <ClientOnly fallback={
                  <Button 
                    size="lg" 
                    className="bg-amber-600 hover:bg-amber-700 text-white h-12 px-6 text-lg shadow-md"
                    aria-label="Schedule an appointment"
                  >
                    Start Your Healing Journey
                  </Button>
                }>
                  <Button 
                    size="lg" 
                    className="bg-amber-600 hover:bg-amber-700 text-white h-12 px-6 text-lg shadow-md transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1"
                    onClick={handleScheduleClick}
                    aria-label="Schedule an appointment"
                  >
                    Start Your Healing Journey
                  </Button>
                </ClientOnly>
                
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-amber-300 text-amber-700 hover:bg-amber-50 h-12 px-6 text-lg group"
                  asChild
                >
                  <Link href="/services" aria-label="Learn more about our services">
                    See How I Can Help
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
              
              <div className="mt-8 flex items-center justify-center md:justify-start">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-amber-100 flex items-center justify-center text-xs font-medium text-amber-800">
                      {i}
                    </div>
                  ))}
                </div>
                <p className="ml-3 text-sm text-gray-600">
                  <span className="font-semibold">Helping clients</span> in Grand Blanc
                </p>
              </div>
            </div>
            
            <div className="relative h-[400px] rounded-xl overflow-hidden shadow-xl">
              <ClientOnly fallback={
                <div className="w-full h-full bg-gray-200 animate-pulse"></div>
              }>
                <Image 
                  src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                  alt="Comfortable therapy office with warm lighting and professional setting"
                  fill
                  className="object-cover"
                />
              </ClientOnly>
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              
              {/* Floating badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-lg">
                <div className="flex items-center">
                  <div className="flex-shrink-0 mr-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-amber-600" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">10751 S. Saginaw Street, Suite L</p>
                    <p className="text-xs text-gray-600">Grand Blanc, MI 48439</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-white" style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0)" }}></div>
      <div className="absolute -bottom-12 right-0 w-48 h-48 bg-amber-100 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute -top-12 left-0 w-64 h-64 bg-amber-200 rounded-full opacity-10 blur-3xl"></div>
    </section>
  );
}
