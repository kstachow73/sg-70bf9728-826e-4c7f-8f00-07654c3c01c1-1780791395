
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Phone, Mail, MapPin, Calendar, ExternalLink } from "lucide-react";
import Image from "next/image";
import MapComponent from "@/components/layout/MapComponent";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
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
                href="https://www.psychologytoday.com/us/therapists/a-healthier-you-counseling-center-grand-blanc-mi/1234567" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white p-1 rounded-full"
              >
                <Image 
                  src="/images/logos/psychology-today-logo.svg" 
                  alt="Psychology Today" 
                  width={32} 
                  height={32} 
                />
              </a>
              <a 
                href="https://www.therapyden.com/therapist/a-healthier-you-counseling-center-grand-blanc-mi" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white p-1 rounded-full"
              >
                <Image 
                  src="/images/logos/therapyden-logo.svg" 
                  alt="TherapyDen" 
                  width={32} 
                  height={32} 
                />
              </a>
              <a 
                href="https://portal.monarchtherapy.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white p-1 rounded-full"
              >
                <Image 
                  src="/images/logos/monarch-logo.svg" 
                  alt="Monarch" 
                  width={32} 
                  height={32} 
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
                  asChild
                  variant="outline" 
                  className="mt-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-gray-900"
                >
                  <a href="https://portal.monarchtherapy.com/" target="_blank" rel="noopener noreferrer">
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule Appointment
                  </a>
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
            <a 
              href="https://maps.google.com/?q=10751+S.+Saginaw+Street,+Suite+L,+Grand+Blanc,+MI+48439" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center mt-2 text-amber-400 hover:text-amber-300 transition-colors"
            >
              <span>Get Directions</span>
              <ExternalLink className="h-4 w-4 ml-1" />
            </a>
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
              <Link href="/privacy-policy" className="text-white hover:text-amber-300 text-sm transition-colors">
                Privacy Policy
              </Link>
              <Separator orientation="vertical" className="h-4 bg-gray-700" />
              <Link href="/terms-of-service" className="text-white hover:text-amber-300 text-sm transition-colors">
                Terms of Service
              </Link>
              <Separator orientation="vertical" className="h-4 bg-gray-700" />
              <Link href="/accessibility" className="text-white hover:text-amber-300 text-sm transition-colors">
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
