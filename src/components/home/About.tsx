
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function About() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="bg-amber-50 p-8 rounded-lg border border-amber-100 relative">
              <div className="absolute -top-5 -left-5 bg-amber-600 text-white p-4 rounded-lg shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-2">Professional Background</h3>
              <p className="text-gray-600 mb-4">
                As a Licensed Master Social Worker (LMSW) with specialized training in substance use disorders and mental health treatment, I bring extensive experience to my practice at A Healthier You Counseling Center in Grand Blanc, Michigan.
              </p>
              <p className="text-gray-600 mb-4">
                My approach combines evidence-based techniques with compassionate, client-centered care. I believe in treating the whole person, addressing both the symptoms and underlying causes of substance use and mental health challenges.
              </p>
              <div className="mt-6 space-y-3">
                <div className="flex items-center">
                  <div className="bg-amber-100 p-2 rounded-full mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <span className="text-gray-700">MSW, Licensed Master Social Worker (LMSW)</span>
                </div>
                <div className="flex items-center">
                  <div className="bg-amber-100 p-2 rounded-full mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <span className="text-gray-700">Specialized in Substance Use Disorders</span>
                </div>
                <div className="flex items-center">
                  <div className="bg-amber-100 p-2 rounded-full mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <span className="text-gray-700">Experience with Depression & Anxiety</span>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About Kevin</h2>
            <p className="text-xl text-gray-600 mb-6">
              I'm dedicated to helping individuals overcome substance use disorders and mental health challenges through compassionate, evidence-based care.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              My approach to therapy is collaborative and strengths-based. I believe that each person has the internal resources needed for healing and growth, and my role is to help you access those resources and develop new skills to overcome challenges.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Whether you're struggling with substance use, depression, anxiety, or other mental health concerns, I provide a safe, non-judgmental space where you can explore your experiences and work toward positive change.
            </p>
            <div className="mt-8">
              <Button asChild className="bg-amber-600 hover:bg-amber-700 h-11 min-w-[180px]">
                <Link href="/about">
                  Learn More About My Approach
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
