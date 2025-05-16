
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function About() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About Alicia Hu</h2>
            <p className="text-lg text-gray-700 mb-6">
              As a licensed therapist with over 10 years of experience, I provide a warm, non-judgmental space where you can explore your challenges and work toward meaningful change.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              My approach integrates evidence-based techniques including Cognitive Behavioral Therapy (CBT), EMDR, and mindfulness practices, tailored to your unique needs and goals.
            </p>
            <p className="text-lg text-gray-700 mb-8">
              I specialize in helping individuals and couples navigate anxiety, depression, trauma, relationship issues, and life transitions with compassion and practical strategies.
            </p>
            <Button asChild className="bg-teal-600 hover:bg-teal-700">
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
