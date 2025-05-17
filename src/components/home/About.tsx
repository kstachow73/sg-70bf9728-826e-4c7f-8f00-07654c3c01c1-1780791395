
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function About() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About A Healthier You Counseling Center</h2>
          <p className="text-xl text-gray-600 mb-8">
            Located in Grand Blanc, Michigan, A Healthier You Counseling Center is dedicated to providing compassionate, evidence-based mental health care in a welcoming environment.
          </p>
          
          <div className="space-y-6 text-left">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Our Mission</h3>
              <p className="text-gray-600">
                We're committed to helping individuals and families overcome challenges, develop effective coping strategies, and create more fulfilling lives. Our practice is founded on the belief that everyone deserves access to quality mental health care delivered with empathy and respect.
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Our Approach</h3>
              <p className="text-gray-600">
                At A Healthier You, we take a collaborative, strengths-based approach to therapy. We recognize that each person's journey is unique, which is why we tailor our therapeutic methods to meet your specific needs and goals. Our practice integrates evidence-based techniques with compassionate care to support your mental health and well-being.
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Our Commitment</h3>
              <p className="text-gray-600">
                We're dedicated to creating a safe, non-judgmental space where you can explore challenges, develop insights, and build practical skills for lasting change. Whether you're struggling with depression, anxiety, relationship issues, or other concerns, we're here to support you every step of the way.
              </p>
            </div>
          </div>
          
          <div className="mt-10">
            <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-700">
              <Link href="/about">
                Learn More About Our Practice
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
