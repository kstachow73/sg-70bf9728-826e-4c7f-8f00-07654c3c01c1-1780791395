import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, ExternalLink } from "lucide-react";
import Logo from "@/components/layout/Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 text-gray-200">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px] pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center">
              <Logo width={50} height={50} className="mr-2" />
              <div className="flex flex-col">
                <span className="font-bold text-xl text-white">A Healthier You</span>
                <span className="text-sm text-gray-300">Counseling Center</span>
              </div>
            </Link>
            <p className="text-gray-400">
              Empowering you to thrive, not just survive. Professional mental health services in Grand Blanc, Michigan.
            </p>
            <div className="flex items-center space-x-4">
              <a 
                href="https://www.facebook.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white p-2 rounded-full hover:bg-gray-200 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5 text-gray-900" />
              </a>
              <a 
                href="https://www.instagram.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white p-2 rounded-full hover:bg-gray-200 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 text-gray-900" />
              </a>
              <a 
                href="https://twitter.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white p-2 rounded-full hover:bg-gray-200 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5 text-gray-900" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-amber-300 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-amber-300 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-gray-400 hover:text-amber-300 transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/insurance-fees" className="text-gray-400 hover:text-amber-300 transition-colors">
                  Insurance & Fees
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-amber-300 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-400 hover:text-amber-300 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/client-documents" className="text-gray-400 hover:text-amber-300 transition-colors">
                  Client Documents
                </Link>
              </li>
              <li>
                <Link href="/providers/referrals" className="text-gray-400 hover:text-amber-300 transition-colors">
                  Provider Referrals
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4 text-white">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-amber-400 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400">
                  10751 S. Saginaw Street, Suite L<br />
                  Grand Blanc, MI 48439
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-amber-400 mr-2 flex-shrink-0" />
                <a href="tel:+18662272708" className="text-gray-400 hover:text-amber-300 transition-colors">
                  (866) 227-2708
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-amber-400 mr-2 flex-shrink-0" />
                <a href="mailto:info@ahycc.com" className="text-gray-400 hover:text-amber-300 transition-colors">
                  info@ahycc.com
                </a>
              </li>
            </ul>
            
            <div className="mt-6">
              <h4 className="font-medium text-white mb-2">Office Hours</h4>
              <p className="text-gray-400">Monday - Friday: 9am - 5pm</p>
              <p className="text-gray-400">Saturday - Sunday: Closed</p>
              <p className="text-gray-400 mt-2 text-sm">Evening appointments available upon request</p>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4 text-white">Newsletter</h3>
            <p className="text-gray-400 mb-4">
              Subscribe to receive mental health tips, resources, and updates.
            </p>
            <div className="space-y-3">
              <Input 
                type="email" 
                placeholder="Your email address" 
                className="bg-gray-800 border-gray-700 text-gray-200 placeholder:text-gray-500 focus:border-amber-400"
              />
              <Button className="w-full bg-amber-500 hover:bg-amber-600 text-white">
                Subscribe
              </Button>
            </div>
            
            <div className="mt-8">
              <h4 className="font-medium text-white mb-3">Professional Profiles</h4>
              <div className="flex items-center space-x-4">
                <a 
                  href="https://www.psychologytoday.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white p-1.5 rounded hover:opacity-90 transition-opacity"
                  aria-label="Psychology Today Profile"
                >
                  <Image 
                    src="/psychologytoday-matwj84l.webp" 
                    alt="Psychology Today" 
                    width={30} 
                    height={30}
                  />
                </a>
                <a 
                  href="https://www.therapyden.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white p-1.5 rounded hover:opacity-90 transition-opacity"
                  aria-label="TherapyDen Profile"
                >
                  <Image 
                    src="/therapyden-matwhv1e.webp" 
                    alt="TherapyDen" 
                    width={30} 
                    height={30}
                  />
                </a>
                <a 
                  href="https://www.monarchnotes.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white p-1.5 rounded hover:opacity-90 transition-opacity"
                  aria-label="Monarch Profile"
                >
                  <Image 
                    src="/monarch-matwjlz8.webp" 
                    alt="Monarch" 
                    width={30} 
                    height={30}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="relative py-4 my-8">
          <div className="absolute left-0 right-0 h-1 overflow-hidden">
            <div className="animate-rainbow-slide absolute h-full w-[200%] bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 via-indigo-500 via-purple-500 to-red-500"></div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <div className="mb-4 md:mb-0">
            <p>&copy; {currentYear} A Healthier You Counseling Center. All rights reserved.</p>
          </div>
          <div className="flex space-x-6">
            <Link href="/privacy-policy" className="hover:text-amber-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-amber-300 transition-colors">
              Terms of Service
            </Link>
            <Link href="/sitemap.xml" className="hover:text-amber-300 transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
