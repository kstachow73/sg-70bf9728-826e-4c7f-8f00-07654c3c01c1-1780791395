
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About Our Practice</h2>
            
            <div className="space-y-4 text-gray-600">
              <p>
                At A Healthier You Counseling Center, we believe in <span className="text-amber-600 font-semibold">empowering you to thrive, not just survive</span>. Our approach to therapy is centered on helping you develop the skills and insights needed to overcome challenges and build a more fulfilling life.
              </p>
              
              <p>
                Located in Grand Blanc, Michigan, our practice provides a warm, non-judgmental environment where you can explore your concerns and work toward meaningful change. We specialize in evidence-based approaches that address both immediate symptoms and underlying causes.
              </p>
              
              <p>
                Whether you're struggling with depression, anxiety, relationship issues, or life transitions, we're here to support your journey toward mental wellness and personal growth.
              </p>
            </div>
            
            <div className="mt-8">
              <Button asChild variant="outline" className="border-amber-400 text-amber-700 hover:bg-amber-50">
                <Link href="/about">
                  Learn More About Us
                </Link>
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-amber-50 p-8 rounded-lg border border-amber-200">
              <div className="flex items-center mb-6">
                <div className="w-20 h-20 rounded-full overflow-hidden mr-4">
                  <Image 
                    src="/portrait-bottom-right-maspdqw7.png"
                    alt="Kevin B. Stachowiak, MSW, LMSW"
                    width={80}
                    height={80}
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Kevin B. Stachowiak, MSW, LMSW</h3>
                  <p className="text-gray-600">Licensed Masters Social Worker</p>
                </div>
              </div>
              
              <blockquote className="text-gray-700 italic mb-6">
                "My goal is to help you not only overcome your current challenges but to develop the resilience and skills that allow you to truly thrive in all aspects of your life."
              </blockquote>
              
              <div className="space-y-3 text-gray-600">
                <p>
                  Kevin brings extensive experience in treating depression, anxiety, trauma, and relationship issues. His approach combines evidence-based techniques with compassionate, client-centered care.
                </p>
                
                <p>
                  He creates a safe, affirming space for all clients, regardless of background, identity, or life circumstances.
                </p>
              </div>
              
              <div className="mt-6">
                <Button asChild size="sm" className="bg-amber-600 hover:bg-amber-700 text-white">
                  <Link href="/about#therapist">
                    Read Full Bio
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-amber-100 rounded-full -z-10"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-amber-200 rounded-full opacity-50 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
