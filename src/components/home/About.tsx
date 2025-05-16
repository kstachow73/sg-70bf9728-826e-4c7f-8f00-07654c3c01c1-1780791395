
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function About() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About A Healthier You</h2>
            <div className="text-blue-600 font-medium mb-4">
              Led by Kevin B. Stachowiak, MSW, LMSW - Licensed Therapist in Grand Blanc, Michigan
            </div>
            <p className="text-lg text-gray-700 mb-6">
              At A Healthier You Counseling Center, we believe in a collaborative, person-centered approach to therapy that respects your unique experiences and goals. Our practice is led by Kevin B. Stachowiak, a Licensed Master Social Worker (LMSW) with over 15 years of experience in substance use disorder treatment and mental health services.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              Kevin currently serves as the Clinical Director at Ascension Genesys Hospital, where he leads substance use disorder treatment programs. His approach combines evidence-based practices with compassionate care to help clients achieve lasting recovery and improved mental health.
            </p>
            <p className="text-lg text-gray-700 mb-8">
              We specialize in treating substance use disorders, co-occurring disorders, and trauma, with expertise in cognitive-behavioral therapy, motivational interviewing, and trauma-informed care. We're committed to creating a safe, non-judgmental space where you can explore challenges and develop effective coping strategies.
            </p>
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <Link href="/about">
                Learn More About Our Approach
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
