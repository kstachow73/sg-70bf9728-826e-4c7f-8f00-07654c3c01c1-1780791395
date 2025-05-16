
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function About() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About AHYCC</h2>
            <p className="text-lg text-gray-700 mb-6">
              At AHYCC, we believe in a holistic approach to mental health and wellbeing. Our practice is founded on the principles of compassion, respect, and evidence-based care.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              With over 15 years of experience, our team of licensed therapists is dedicated to providing a safe and supportive environment where you can explore your challenges and work toward positive change.
            </p>
            <p className="text-lg text-gray-700 mb-8">
              We understand that seeking therapy is a personal journey, and we're committed to walking alongside you every step of the way.
            </p>
            <Button asChild className="bg-teal-600 hover:bg-teal-700">
              <Link href="/about">
                Learn More About Us
              </Link>
            </Button>
          </div>
          <div className="order-1 lg:order-2 bg-gray-200 rounded-lg h-[400px] flex items-center justify-center">
            <p className="text-gray-500 text-center px-4">Therapist Image Placeholder<br/>(You can upload your own image here)</p>
          </div>
        </div>
      </div>
    </section>
  );
}
