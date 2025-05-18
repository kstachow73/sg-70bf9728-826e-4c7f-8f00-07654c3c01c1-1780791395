
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  const handleScheduleClick = () => {
    window.open("https://portal.monarchtherapy.com/", "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-amber-50 to-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:20px_20px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] relative z-10">
        <div className="py-12 md:py-16 lg:py-20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="text-center md:text-left">
              <div className="flex items-center mb-6 justify-center md:justify-start">
                <div className="mr-4">
                  <span className="text-xl md:text-2xl font-bold text-gray-900">
                    A Healthier You
                  </span>
                  <span className="ml-2 text-lg md:text-xl text-gray-600">
                    Counseling Center
                  </span>
                </div>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-3">
                Take Your First Step Toward <span className="text-amber-600">Healing and Growth</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-amber-700 font-semibold mb-6">
                Empowering You to Thrive, Not Just Survive
              </p>
              
              <p className="text-xl text-gray-600 mb-8">
                Finding relief from anxiety, depression, or relationship challenges starts here. Compassionate, evidence-based therapy tailored to your unique needs in Grand Blanc, Michigan.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button 
                  size="lg" 
                  className="bg-amber-600 hover:bg-amber-700 text-white h-12 px-6 text-lg"
                  onClick={handleScheduleClick}
                  aria-label="Schedule an appointment"
                >
                  Start Your Healing Journey
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-amber-300 text-amber-700 hover:bg-amber-50 h-12 px-6 text-lg"
                  asChild
                >
                  <Link href="/services" aria-label="Learn more about our services">
                    See How I Can Help
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="relative h-[400px] rounded-xl overflow-hidden shadow-xl">
              <Image 
                src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                alt="Comfortable therapy office with warm lighting and professional setting"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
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
