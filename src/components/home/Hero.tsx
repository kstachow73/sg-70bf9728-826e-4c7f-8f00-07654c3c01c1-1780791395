
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-teal-50 to-white py-20 md:py-28 lg:py-32">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Begin Your Journey to<br />
              <span className="text-teal-600">Healing and Recovery</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Specialized therapy for substance use disorders and trauma recovery in Grand Blanc, Michigan. Compassionate, evidence-based care tailored to your unique needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="bg-teal-600 hover:bg-teal-700 text-lg">
                <Link href="#contact">
                  Schedule a Consultation
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-teal-300 text-teal-700 hover:bg-teal-50 text-lg">
                <Link href="#services">
                  Explore Services
                </Link>
              </Button>
            </div>
            <p className="mt-6 text-gray-500">
              In-person and telehealth options available
            </p>
          </div>
          <div className="relative">
            <div className="bg-white rounded-lg shadow-xl p-8 border border-teal-100">
              <div className="text-center mb-6">
                <div className="inline-block bg-teal-100 p-3 rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Kevin B. Stachowiak, MSW, LMSW</h2>
                <p className="text-gray-600">Licensed Master Social Worker</p>
              </div>
              <div className="space-y-4">
                <div className="bg-teal-50 p-4 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-2">Specializing in:</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <svg className="h-5 w-5 text-teal-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Substance Use Disorders</span>
                    </li>
                    <li className="flex items-center">
                      <svg className="h-5 w-5 text-teal-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Trauma Recovery</span>
                    </li>
                    <li className="flex items-center">
                      <svg className="h-5 w-5 text-teal-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Co-Occurring Disorders</span>
                    </li>
                    <li className="flex items-center">
                      <svg className="h-5 w-5 text-teal-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Anxiety & Depression</span>
                    </li>
                  </ul>
                </div>
                <div className="text-center">
                  <Button asChild className="w-full bg-teal-600 hover:bg-teal-700">
                    <Link href="#contact">
                      Get Started Today
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
            <div className="absolute -z-10 top-6 left-6 right-6 bottom-6 bg-teal-200 rounded-lg"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
