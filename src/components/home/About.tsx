
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">About My Practice</h2>
            
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                At A Healthier You Counseling Center, I believe in <span className="text-sage-600 font-semibold">empowering you to thrive, not just survive</span>. My approach to therapy is centered on helping you develop the skills and insights needed to overcome challenges and build a more fulfilling life.
              </p>
              
              <p>
                Located in Grand Blanc, Michigan, my practice provides a warm, non-judgmental environment where you can explore your concerns and work toward meaningful change. I specialize in evidence-based approaches that address both immediate symptoms and underlying causes.
              </p>
              
              <p>
                Whether you're struggling with depression, anxiety, relationship issues, or life transitions, I'm here to support your journey toward mental wellness and personal growth.
              </p>
            </div>
            
            <div className="mt-10">
              <Button asChild variant="outline" className="border-sage-400 text-sage-700 hover:bg-sage-50 h-12 px-8 text-lg font-medium">
                <Link href="/about">
                  Learn More About Me
                </Link>
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-sage-50 p-8 rounded-xl border border-sage-200 shadow-sm">
              <div className="flex items-center mb-8">
                <div className="w-24 h-24 rounded-full overflow-hidden mr-6 border-2 border-sage-200">
                  <Image 
                    src="/portrait-bottom-right-maspdqw7.png"
                    alt="Kevin B. Stachowiak, MSW, LMSW"
                    width={96}
                    height={96}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Kevin B. Stachowiak, MSW, LMSW</h3>
                  <p className="text-gray-600 font-medium">Licensed Masters Social Worker</p>
                </div>
              </div>
              
              <blockquote className="text-gray-700 italic mb-8 text-lg leading-relaxed">
                "My goal is to help you not only overcome your current challenges but to develop the resilience and skills that allow you to truly thrive in all aspects of your life."
              </blockquote>
              
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  I bring extensive experience in treating depression, anxiety, trauma, and relationship issues. My approach combines evidence-based techniques with compassionate, client-centered care.
                </p>
                
                <p>
                  I create a safe, affirming space for all clients, regardless of background, identity, or life circumstances.
                </p>
              </div>
              
              <div className="mt-8">
                <Button asChild size="sm" className="bg-sage-600 hover:bg-sage-700 text-white h-11 px-6 font-medium">
                  <Link href="/about#therapist">
                    Read Full Bio
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-sage-100 rounded-full -z-10"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-sage-200 rounded-full opacity-50 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
