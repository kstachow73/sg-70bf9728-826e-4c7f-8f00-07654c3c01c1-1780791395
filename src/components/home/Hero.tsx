
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-r from-teal-500 to-teal-700 text-white">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] py-20 md:py-32 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Compassionate Counseling for Life's Challenges
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-teal-50">
            Specializing in anxiety, depression, trauma, and relationship counseling in a safe, 
            supportive environment for individuals and couples.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="bg-white text-teal-700 hover:bg-teal-50">
              <Link href="/contact">
                Schedule a Consultation
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white/10">
              <Link href="/services">
                Discover My Approach
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
