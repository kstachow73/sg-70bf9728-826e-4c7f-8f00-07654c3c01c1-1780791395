
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Printer } from "lucide-react";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import Logo from "@/components/layout/Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="mb-6">
              <Logo />
            </div>
            <p className="mb-6">
              Specialized therapy for substance use disorders, depression, anxiety, and other mental health concerns in Grand Blanc, Michigan. Compassionate, evidence-based care tailored to your unique needs.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.psychologytoday.com/us/therapists/kevin-stachowiak-grand-blanc-mi/959978"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-amber-600 h-10 w-10 rounded-full flex items-center justify-center transition-colors"
                aria-label="Psychology Today Profile"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
                  <path d="M13 7h-2v6h2v-6zm0 8h-2v2h2v-2z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/kstachowiak/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-amber-600 h-10 w-10 rounded-full flex items-center justify-center transition-colors"
                aria-label="LinkedIn Profile"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://www.therapyden.com/therapist/kevin-stachowiak-grand-blanc-mi"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-amber-600 h-10 w-10 rounded-full flex items-center justify-center transition-colors"
                aria-label="TherapyDen Profile"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 2H5c-1.103 0-2 .897-2 2v16c0 1.103.897 2 2 2h14c1.103 0 2-.897 2-2V4c0-1.103-.897-2-2-2zm-6.8 15h-2.4v-1.5h2.4V17zm4.8-4h-12v-1.5h12V13zm0-3h-12v-1.5h12V10zm0-3h-12V5.5h12V7z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="hover:text-amber-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-amber-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-amber-400 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-amber-400 transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-amber-400 transition-colors">
                  Contact
                </Link>
              </li>
              <li className="pt-2">
                <AppointmentWidget />
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services#substance-use" className="hover:text-amber-400 transition-colors">
                  Substance Use Disorder Treatment
                </Link>
              </li>
              <li>
                <Link href="/services#depression-anxiety" className="hover:text-amber-400 transition-colors">
                  Depression & Anxiety
                </Link>
              </li>
              <li>
                <Link href="/services#co-occurring" className="hover:text-amber-400 transition-colors">
                  Co-Occurring Disorders
                </Link>
              </li>
              <li>
                <Link href="/services#individual" className="hover:text-amber-400 transition-colors">
                  Individual Therapy
                </Link>
              </li>
              <li>
                <Link href="/services#family" className="hover:text-amber-400 transition-colors">
                  Family Therapy
                </Link>
              </li>
              <li>
                <Link href="/services#telehealth" className="hover:text-amber-400 transition-colors">
                  Telehealth Services
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-6">Contact Information</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-amber-400 mr-3 mt-0.5" />
                <span>
                  10751 S. Saginaw Street, Suite L<br />
                  Grand Blanc, MI 48439
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-amber-400 mr-3" />
                <div>
                  <a href="tel:+18662272708" className="hover:text-amber-400 transition-colors block">
                    (866) 227-2708 Toll Free
                  </a>
                  <a href="tel:+18102075384" className="hover:text-amber-400 transition-colors block">
                    (810) 207-5384 Local
                  </a>
                </div>
              </li>
              <li className="flex items-center">
                <Printer className="h-5 w-5 text-amber-400 mr-3" />
                <span>(866) 228-0042 Fax</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-amber-400 mr-3" />
                <a href="mailto:help@ahycc.com" className="hover:text-amber-400 transition-colors">
                  help@ahycc.com
                </a>
              </li>
              <li className="flex items-start">
                <Clock className="h-5 w-5 text-amber-400 mr-3 mt-0.5" />
                <span>
                  Monday - Friday: 9:00 AM - 5:00 PM<br />
                  Saturday: By appointment<br />
                  Sunday: Closed
                </span>
              </li>
              <li className="mt-2">
                <AppointmentWidget />
              </li>
            </ul>
          </div>
        </div>

        {/* Location Map */}
        <div className="mt-12 border-t border-gray-800 pt-8">
          <h3 className="text-white text-lg font-semibold mb-4 text-center">Our Location</h3>
          <div className="w-full h-64 md:h-80 rounded-lg overflow-hidden">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2918.8005467953257!2d-83.63118812346546!3d42.92756270261753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88234f2a93277877%3A0x7f3c6a8818e83479!2s10751%20S%20Saginaw%20St%2C%20Grand%20Blanc%2C%20MI%2048439!5e0!3m2!1sen!2sus!4v1716068293028!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="A Healthier You Counseling Center Location"
              className="rounded-lg"
            ></iframe>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {currentYear} A Healthier You Counseling Center. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <Link href="/privacy-policy" className="hover:text-amber-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-amber-400 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
