
import dynamic from "next/dynamic";

const TestimonialCarousel = dynamic(() => import("@/components/testimonials/TestimonialCarousel"), { ssr: false });

export default function TestimonialSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Client Stories</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from individuals who have experienced positive change through our work together at A Healthier You Counseling Center.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto bg-sage-50/50 p-8 rounded-xl">
          <TestimonialCarousel />
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            Testimonials are from real clients with permission. Names have been changed to protect privacy.
          </p>
        </div>
      </div>
    </section>
  );
}
