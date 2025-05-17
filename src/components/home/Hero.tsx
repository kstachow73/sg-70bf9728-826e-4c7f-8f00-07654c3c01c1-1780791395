
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:20px_20px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] relative z-10">
        <div className="flex flex-col lg:flex-row items-center py-12 md:py-16 lg:py-20 gap-8 lg:gap-12">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6">
              Begin Your Journey to <span className="text-amber-600">Mental Wellness</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Professional therapy services in Grand Blanc, Michigan. Specializing in depression, anxiety, and helping you achieve a healthier, more balanced life.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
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
          
          <div className="flex-1 w-full max-w-lg lg:max-w-none">
            <div className="relative h-[400px] md:h-[500px] w-full rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/therapy-session.jpg"
                alt="Therapy session at A Healthier You Counseling Center"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
