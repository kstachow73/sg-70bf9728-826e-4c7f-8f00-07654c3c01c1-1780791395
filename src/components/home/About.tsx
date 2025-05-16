
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function About() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About Kevin Stachowiak</h2>
            <p className="text-lg text-gray-700 mb-6">
              As a Licensed Master Social Worker (LMSW) and Certified Advanced Alcohol and Drug Counselor (CAADC), I provide compassionate, evidence-based therapy for individuals struggling with addiction and mental health challenges.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              My approach combines cognitive-behavioral therapy, motivational interviewing, and trauma-informed care to help you develop the skills and insights needed for lasting recovery and improved mental health.
            </p>
            <p className="text-lg text-gray-700 mb-8">
              I specialize in treating substance use disorders, anxiety, depression, and trauma, with a particular focus on helping clients build resilience and develop healthier coping mechanisms.
            </p>
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <Link href="/about">
                Learn More About My Approach
              </Link>
            </Button>
          </div>
          <div className="order-1 lg:order-2 bg-gray-200 rounded-lg h-[400px] flex items-center justify-center">
            <p className="text-gray-500 text-center px-4">Therapist Portrait<br/>(You can upload your professional photo here)</p>
          </div>
        </div>
      </div>
    </section>
  );
}
