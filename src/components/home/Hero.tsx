
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:20px_20px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] relative z-10">
        <div className="py-12 md:py-16 lg:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6">
              Begin Your Journey to <span className="text-amber-600">Mental Wellness</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              Professional therapy services in Grand Blanc, Michigan. Specializing in depression, anxiety, and helping you achieve a healthier, more balanced life.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-amber-600 hover:bg-amber-700 text-white h-12 px-6 text-lg"
                onClick={() => window.open("https://ahealthieryoucounselingcenter.clientsecure.me", "_blank")}
              >
                Schedule Appointment
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="border-amber-300 text-amber-700 hover:bg-amber-50 h-12 px-6 text-lg"
                asChild
              >
                <Link href="/services">
                  Explore Services
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
