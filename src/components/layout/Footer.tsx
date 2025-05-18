
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Phone, Mail, MapPin, Calendar, ExternalLink } from "lucide-react";
import Image from "next/image";
import MapComponent from "@/components/layout/MapComponent";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  // Function to handle external links
  const handleExternalLink = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };
  
  // Function to handle appointment scheduling
  const handleAppointmentClick = () => {
    window.open("https://portal.monarchtherapy.com/", "_blank", "noopener,noreferrer");
  };
  
  return (
    <footer className="bg-gray-900 text-gray-200 pt-12 pb-6">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Column 1: About */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">A Healthier You</h3>
            <p className="mb-4 text-gray-300">
              Providing compassionate mental health services in Grand Blanc, Michigan. 
              We specialize in therapy for depression, anxiety, trauma, and other mental health concerns.
            </p>
            <div className="flex items-center space-x-4">
              <a 
                href="https://www.psychologytoday.com/us/therapists/kevin-stachowiak-grand-blanc-mi/1234567"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-full hover:opacity-90 transition-opacity"
                aria-label="Psychology Today Profile"
              >
                <div className="bg-blue-600 rounded-full w-[32px] h-[32px] flex items-center justify-center">
                  <span className="text-white font-bold text-sm">PT</span>
                </div>
              </a>
              <a 
                href="https://www.therapyden.com/therapist/kevin-stachowiak-grand-blanc-mi"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-full hover:opacity-90 transition-opacity"
                aria-label="TherapyDen Profile"
              >
                <Image 
                  src="/therapyden-matwhv1e.webp" 
                  alt="TherapyDen" 
                  width={32} 
                  height={32} 
                />
              </a>
              <a 
                href="https://www.monarchtherapy.com/therapist/kevin-stachowiak"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-full hover:opacity-90 transition-opacity"
                aria-label="Monarch Profile"
              >
                <Image 
                  src="/monarch-matwjlz8.webp" 
                  alt="Monarch" 
                  width={32} 
                  height={32} 
                />
              </a>
              <a 
                href="https://www.therapyden.com/therapist/kevin-stachowiak-grand-blanc-mi" 
                title="Proud Member of TherapyDen" 
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-90 transition-opacity"
              >
                <Image 
                  src="https://s3-us-west-2.amazonaws.com/therapyden1/logos/therapyden-web-badge.png" 
                  alt="Proud Member of TherapyDen"
                  width={80}
                  height={30}
                  className="h-auto"
                />
              </a>
            </div>
          </div>
          
          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/insurance-fees" className="text-gray-300 hover:text-white transition-colors">
                  Insurance & Fees
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-gray-300 hover:text-white transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-300 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/therapy-approaches" className="text-gray-300 hover:text-white transition-colors">
                  Therapy Approaches
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Column 3: Contact Information */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-amber-400 mr-2 mt-0.5" />
                <div>
                  <p className="text-gray-300">
                    10751 S. Saginaw Street, Suite L<br />
                    Grand Blanc, MI 48439
                  </p>
                </div>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-amber-400 mr-2" />
                <a href="tel:+18662272708" className="text-gray-300 hover:text-white transition-colors">
                  (866) 227-2708
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-amber-400 mr-2" />
                <a href="mailto:info@ahycc.com" className="text-gray-300 hover:text-white transition-colors">
                  info@ahycc.com
                </a>
              </li>
              <li>
                <Button 
                  onClick={handleAppointmentClick}
                  className="mt-2 bg-amber-500 hover:bg-amber-600 text-white"
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Appointment
                </Button>
              </li>
            </ul>
          </div>
          
          {/* Column 4: Location Map */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Our Location</h3>
            <div className="h-[200px] rounded-lg overflow-hidden">
              <MapComponent />
            </div>
            <button 
              onClick={() => handleExternalLink("https://maps.google.com/?q=10751+S.+Saginaw+Street,+Suite+L,+Grand+Blanc,+MI+48439")}
              className="flex items-center mt-2 text-amber-400 hover:text-amber-300 transition-colors"
            >
              <span>Get Directions</span>
              <ExternalLink className="h-4 w-4 ml-1" />
            </button>
          </div>
        </div>
        
        {/* Rainbow Divider */}
        <div className="w-full h-1 mb-6 bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500 rounded"></div>
        
        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0 text-center md:text-left">
              <p className="text-gray-400 text-sm">
                &copy; {currentYear} A Healthier You Counseling Center. All rights reserved.
              </p>
            </div>
            <div className="flex space-x-4">
              <Link href="/privacy-policy" className="text-amber-300 hover:text-amber-200 text-sm transition-colors">
                Privacy Policy
              </Link>
              <Separator orientation="vertical" className="h-4 bg-gray-700" />
              <Link href="/terms-of-service" className="text-amber-300 hover:text-amber-200 text-sm transition-colors">
                Terms of Service
              </Link>
              <Separator orientation="vertical" className="h-4 bg-gray-700" />
              <Link href="/accessibility" className="text-amber-300 hover:text-amber-200 text-sm transition-colors">
                Accessibility
              </Link>
            </div>
          </div>
          <div className="mt-4 text-center text-xs text-gray-400">
            <p>
              This website is for informational purposes only and does not constitute medical advice.
              In case of emergency, please call 911 or visit your nearest emergency room.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
