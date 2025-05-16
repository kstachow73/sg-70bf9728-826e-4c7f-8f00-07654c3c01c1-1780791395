
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-r from-blue-500 to-blue-700 text-white">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] py-20 md:py-32 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Compassionate Therapy for Addiction & Mental Health
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-50">
            Kevin B. Stachowiak, MSW, LMSW - Specializing in substance use disorders, co-occurring disorders, and trauma recovery in Grand Blanc, MI. 
            Offering both in-person and telehealth options.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="bg-white text-blue-700 hover:bg-blue-50">
              <Link href="/contact">
                Schedule a Consultation
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white/10">
              <Link href="/services">
                Explore Treatment Options
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
