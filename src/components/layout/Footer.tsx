
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, Printer, Facebook, Instagram, Twitter, BookOpen, Video } from "lucide-react";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import Logo from "@/components/layout/Logo";
import { useState, useEffect } from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [mapLoaded, setMapLoaded] = useState(false);
  const [isMapVisible, setIsMapVisible] = useState(false);

  // Use Intersection Observer to lazy load the map only when it's about to come into view
  useEffect(() => {
    if (typeof window !== "undefined" && !mapLoaded) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setIsMapVisible(true);
            observer.disconnect();
          }
        },
        { rootMargin: "200px" } // Load the map when it's 200px from entering the viewport
      );

      const mapContainer = document.getElementById("map-container");
      if (mapContainer) {
        observer.observe(mapContainer);
      }

      return () => {
        if (mapContainer) {
          observer.unobserve(mapContainer);
        }
      };
    }
  }, [mapLoaded]);

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] py-12">
        {/* Subtle rainbow divider at the top of the footer */}
        <div className="flex w-full h-1 mb-8 rounded overflow-hidden">
          <div className="w-1/6 bg-red-500"></div>
          <div className="w-1/6 bg-orange-500"></div>
          <div className="w-1/6 bg-yellow-500"></div>
          <div className="w-1/6 bg-green-500"></div>
          <div className="w-1/6 bg-blue-500"></div>
          <div className="w-1/6 bg-purple-500"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="mb-6">
              <Logo />
            </div>
            <p className="mb-6">
              Specialized therapy for depression, anxiety, and other mental health concerns in Grand Blanc, Michigan. Compassionate, evidence-based care tailored to your unique needs.
            </p>
            <div className="flex space-x-4">
              {/* Psychology Today Logo */}
              <a
                href="https://www.psychologytoday.com/us/therapists/kevin-stachowiak-grand-blanc-mi/959978"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-gray-100 h-10 w-10 rounded-full flex items-center justify-center transition-colors"
                aria-label="Psychology Today Profile"
              >
                <div className="w-6 h-6 flex items-center justify-center">
                  <Image 
                    src="/image-maskb6tt.webp"
                    alt="Psychology Today Logo"
                    width={24}
                    height={24}
                  />
                </div>
              </a>
              
              {/* TherapyDen Logo */}
              <a
                href="https://www.therapyden.com/therapist/kevin-stachowiak-grand-blanc-mi"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-gray-100 h-10 w-10 rounded-full flex items-center justify-center transition-colors"
                aria-label="TherapyDen Profile"
              >
                <div className="w-6 h-6 flex items-center justify-center">
                  <Image 
                    src="/therapyden-maskffef.webp"
                    alt="TherapyDen Logo"
                    width={24}
                    height={24}
                  />
                </div>
              </a>
              
              {/* Monarch Logo */}
              <a
                href="https://www.monarchtherapyservices.com/therapist/kevin-stachowiak"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-gray-100 h-10 w-10 rounded-full flex items-center justify-center transition-colors"
                aria-label="Monarch Profile"
              >
                <div className="w-6 h-6 flex items-center justify-center">
                  <Image 
                    src="/monarch-maskhjkg.webp"
                    alt="Monarch Logo"
                    width={24}
                    height={24}
                  />
                </div>
              </a>
              
              {/* Facebook Icon */}
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-gray-100 h-10 w-10 rounded-full flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5 text-blue-600" />
              </a>
              
              {/* Instagram Icon */}
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-gray-100 h-10 w-10 rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 text-pink-600" />
              </a>
              
              {/* X (Twitter) Icon */}
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-gray-100 h-10 w-10 rounded-full flex items-center justify-center transition-colors"
                aria-label="X (Twitter)"
              >
                <Twitter className="h-5 w-5 text-gray-800" />
              </a>
              
              {/* Goodreads Icon */}
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-gray-100 h-10 w-10 rounded-full flex items-center justify-center transition-colors"
                aria-label="Goodreads"
              >
                <BookOpen className="h-5 w-5 text-amber-700" />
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
                <Link href="/talking-head-creator" className="hover:text-amber-400 transition-colors flex items-center">
                  <Video className="h-4 w-4 mr-2" />
                  Video Creator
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
              <li>
                <Link href="/services#specialized" className="hover:text-amber-400 transition-colors">
                  Gender-Affirming Care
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

        {/* Location Map - Lazy Loaded */}
        <div className="mt-12 border-t border-gray-800 pt-8">
          <h3 className="text-white text-lg font-semibold mb-4 text-center">Our Location</h3>
          <div 
            id="map-container"
            className="w-full h-64 md:h-80 rounded-lg overflow-hidden bg-gray-800 flex items-center justify-center"
          >
            {isMapVisible ? (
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
                onLoad={() => setMapLoaded(true)}
              />
            ) : (
              <div className="text-center p-4">
                <MapPin className="h-10 w-10 text-amber-400 mx-auto mb-2" />
                <p className="text-white">Map loading...</p>
                <p className="text-sm text-gray-400 mt-1">10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439</p>
              </div>
            )}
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
