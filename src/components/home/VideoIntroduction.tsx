
import { Card } from "@/components/ui/card";

export default function VideoIntroduction() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Meet Kevin Stachowiak, MSW, LMSW</h2>
            <p className="text-xl text-gray-600 mb-6">
              Hello, I'm Kevin. I specialize in helping individuals overcome substance use disorders and trauma through evidence-based, compassionate care.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              In this video, I share my approach to therapy and how I work with clients to create lasting positive change. I believe in meeting you where you are and collaborating to develop practical strategies for healing and growth.
            </p>
            <div className="bg-gray-100 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Why clients choose to work with me:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-teal-600 mr-2">✓</span>
                  <span>Specialized expertise in substance use and trauma recovery</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-600 mr-2">✓</span>
                  <span>Compassionate, non-judgmental approach</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-600 mr-2">✓</span>
                  <span>Practical, evidence-based strategies</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-600 mr-2">✓</span>
                  <span>Flexible in-person and telehealth options</span>
                </li>
              </ul>
            </div>
          </div>
          <div>
            <Card className="overflow-hidden border-teal-200 shadow-lg">
              <div className="aspect-w-16 aspect-h-9 bg-gray-100 flex items-center justify-center p-4">
                <div className="text-center p-8">
                  <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-medium text-gray-900 mb-2">Video Introduction</h3>
                  <p className="text-gray-600 mb-4">
                    Upload a personal video introduction here to connect with potential clients.
                  </p>
                  <p className="text-sm text-teal-600">
                    Matthew Ryan LCSW recommends adding a personal video to build trust and connection with potential clients before they even reach out.
                  </p>
                </div>
              </div>
            </Card>
            <p className="text-sm text-gray-500 mt-4 text-center">
              A personal video helps potential clients feel more comfortable reaching out, as they can see and hear you before making that first call.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
