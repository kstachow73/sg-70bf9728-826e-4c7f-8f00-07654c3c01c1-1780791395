
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Printer } from "lucide-react";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import Logo from "@/components/layout/Logo";
import Image from "next/image";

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
              Specialized therapy for depression, anxiety, and other mental health concerns in Grand Blanc, Michigan. Compassionate, evidence-based care tailored to your unique needs.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.psychologytoday.com/us/therapists/kevin-stachowiak-grand-blanc-mi/959978"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-amber-600 h-10 w-10 rounded-full flex items-center justify-center transition-colors"
                aria-label="Psychology Today Profile"
              >
                <div className="h-5 w-5 text-white">
                  <svg viewBox="0 0 200 200" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M100 0C44.8 0 0 44.8 0 100s44.8 100 100 100 100-44.8 100-100S155.2 0 100 0zm0 180c-44.1 0-80-35.9-80-80s35.9-80 80-80 80 35.9 80 80-35.9 80-80 80z"/>
                    <path d="M125 70H75c-2.8 0-5 2.2-5 5v50c0 2.8 2.2 5 5 5h50c2.8 0 5-2.2 5-5V75c0-2.8-2.2-5-5-5zm-5 50H80V80h40v40z"/>
                    <path d="M100 90c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10z"/>
                  </svg>
                </div>
              </a>
              <a
                href="https://www.therapyden.com/therapist/kevin-stachowiak-grand-blanc-mi"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-amber-600 h-10 w-10 rounded-full flex items-center justify-center transition-colors"
                aria-label="TherapyDen Profile"
              >
                <div className="h-5 w-5 text-white">
                  <svg viewBox="0 0 200 200" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M100 0C44.8 0 0 44.8 0 100s44.8 100 100 100 100-44.8 100-100S155.2 0 100 0zm0 180c-44.1 0-80-35.9-80-80s35.9-80 80-80 80 35.9 80 80-35.9 80-80 80z"/>
                    <path d="M65 65h70v70H65z"/>
                    <path d="M100 85c-8.3 0-15 6.7-15 15s6.7 15 15 15 15-6.7 15-15-6.7-15-15-15zm0 25c-5.5 0-10-4.5-10-10s4.5-10 10-10 10 4.5 10 10-4.5 10-10 10z"/>
                  </svg>
                </div>
              </a>
              <a
                href="https://www.monarchtherapyservices.com/therapist/kevin-stachowiak"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-amber-600 h-10 w-10 rounded-full flex items-center justify-center transition-colors"
                aria-label="Monarch Profile"
              >
                <div className="h-5 w-5 text-white">
                  <svg viewBox="0 0 200 200" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M100 0C44.8 0 0 44.8 0 100s44.8 100 100 100 100-44.8 100-100S155.2 0 100 0zm0 180c-44.1 0-80-35.9-80-80s35.9-80 80-80 80 35.9 80 80-35.9 80-80 80z"/>
                    <path d="M150 100c0 27.6-22.4 50-50 50s-50-22.4-50-50 22.4-50 50-50 50 22.4 50 50zm-80 0l30-25 30 25-30 25-30-25z"/>
                  </svg>
                </div>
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
                <Link href="/services#depression-anxiety" className="hover:text-amber-400 transition-colors">
                  Depression & Anxiety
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
