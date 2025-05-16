
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function VideoIntroduction() {
  return (
    <section className="py-16 bg-amber-50/50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Meet Kevin B. Stachowiak, MSW, LMSW</h2>
            <p className="text-xl text-gray-700 mb-6">
              Hello, I'm Kevin. I specialize in helping <span className="italic">you</span> overcome substance use disorders and mental health challenges through evidence-based, compassionate care.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              In this video, I share my approach to therapy and how we'll work together to create lasting positive change. I believe in meeting you where you are and collaborating to develop practical strategies for your healing and growth.
            </p>
            <div className="bg-white p-6 rounded-lg border border-amber-100 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Why clients choose to work with me:</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-amber-600 mr-2 text-xl">✓</span>
                  <span>Specialized expertise in substance use disorders</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-600 mr-2 text-xl">✓</span>
                  <span>Compassionate, non-judgmental approach focused on your needs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-600 mr-2 text-xl">✓</span>
                  <span>Practical, evidence-based strategies you can use right away</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-600 mr-2 text-xl">✓</span>
                  <span>Flexible in-person and telehealth options to fit your life</span>
                </li>
              </ul>
            </div>
          </div>
          <div>
            <Card className="overflow-hidden border-amber-200 shadow-lg">
              <div className="aspect-w-16 aspect-h-9 bg-gray-100 flex items-center justify-center p-4">
                <div className="text-center p-8">
                  <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-medium text-gray-900 mb-2">Personal Video Introduction</h3>
                  <p className="text-gray-700 mb-4">
                    Watch this short video to learn about my approach to therapy and how I can help you on your journey to recovery and healing.
                  </p>
                  <Button className="bg-amber-600 hover:bg-amber-700 text-white h-11 min-w-[180px]">
                    Watch Video
                  </Button>
                </div>
              </div>
            </Card>
            <p className="text-sm text-gray-600 mt-4 text-center">
              "Seeing and hearing your therapist before the first session helps reduce anxiety and builds trust from the start."
            </p>
            <div className="mt-6 text-center">
              <Button asChild variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-50 h-11 min-w-[180px]">
                <a href="https://ahealthieryoucounselingcenter.clientsecure.me/" target="_blank" rel="noopener noreferrer">
                  Schedule Your Consultation
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
