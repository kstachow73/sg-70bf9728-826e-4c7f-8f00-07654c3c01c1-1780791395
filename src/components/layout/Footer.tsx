
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, ExternalLink, User } from "lucide-react";
import Image from "next/image";
import dynamic from "next/dynamic";

// Dynamically import Logo with SSR disabled
const Logo = dynamic(() => import("./Logo"), { ssr: false });

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const officeAddress = "10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439";
  const encodedAddress = encodeURIComponent(officeAddress);
  
  const quickLinks = [
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/therapy-approaches", label: "Approach" },
    { href: "/resources", label: "Resources" },
    { href: "/insurance-fees", label: "Insurance & Fees" },
    { href: "/new-clients", label: "New Clients" },
    { href: "/patient-portal", label: "Patient Portal" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" }
  ];
  
  const resources = [
    { href: "/resources/michigan", label: "Michigan Resources" },
    { href: "/resources/anxiety-toolkit", label: "Anxiety Toolkit" },
    { href: "/resources/depression-recovery", label: "Depression Recovery" },
    { href: "/resources/self-care", label: "Self-Care Strategies" },
    { href: "/mental-health-assessments", label: "Mental Health Assessments" }
  ];
  
  const services = [
    { href: "/services/depression-anxiety", label: "Depression & Anxiety" },
    { href: "/services/transgender-care", label: "Transgender Care" },
    { href: "/therapy-approaches", label: "Therapy Approaches" }
  ];

  // Social media profiles with actual logo images
  const socialProfiles = [
    {
      name: "Psychology Today",
      url: "https://www.psychologytoday.com/us/therapists/kevin-stachowiak-grand-blanc-mi/959978",
      logoSrc: "/psychologytoday-matwj84l.webp"
    },
    {
      name: "TherapyDen",
      url: "https://www.therapyden.com/therapist/kevin-stachowiak-grand-blanc-mi",
      logoSrc: "/therapyden-matwhv1e.webp"
    },
    {
      name: "Monarch",
      url: "https://meetmonarch.com/therapist/kevin-b-stachowiak-msw-lmsw-licensed-masters-social-worker-lmsw-grand-blanc-mi",
      logoSrc: "/monarch-matwjlz8.webp"
    }
  ];

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      {/* Rainbow Divider - Pride Colors with Animation */}
      <div className="relative h-0.5 w-full overflow-hidden">
        <div className="absolute inset-0 flex">
          <div className="h-full w-1/6 bg-red-500 animate-pulse-slow"></div>
          <div className="h-full w-1/6 bg-orange-500 animate-pulse-slow delay-100"></div>
          <div className="h-full w-1/6 bg-yellow-500 animate-pulse-slow delay-200"></div>
          <div className="h-full w-1/6 bg-green-500 animate-pulse-slow delay-300"></div>
          <div className="h-full w-1/6 bg-blue-500 animate-pulse-slow delay-400"></div>
          <div className="h-full w-1/6 bg-purple-500 animate-pulse-slow delay-500"></div>
        </div>
      </div>
      
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px] py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Logo and Contact */}
          <div className="space-y-6">
            <Logo width={60} height={60} withText={true} textSize="lg" />
            
            <div className="space-y-3 mt-6">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-sage-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-700">10751 S. Saginaw Street, Suite L</p>
                  <p className="text-gray-700">Grand Blanc, MI 48439</p>
                  <a 
                    href="https://maps.google.com/?q=10751+S.+Saginaw+Street,+Suite+L,+Grand+Blanc,+MI+48439" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sage-600 hover:underline text-sm inline-flex items-center mt-1"
                  >
                    Get Directions
                    <ExternalLink className="h-3 w-3 ml-1" />
                  </a>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-sage-600 flex-shrink-0" />
                <div>
                  <a href="tel:+18662272708" className="text-gray-700 hover:text-sage-600">
                    (866) 227-2708 Toll Free
                  </a>
                  <p className="text-sm text-gray-500">
                    (810) 207-5384 Local
                  </p>
                  <p className="text-sm text-gray-500">
                    (866) 228-0042 Fax
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-sage-600 flex-shrink-0" />
                <a href="mailto:help@ahycc.com" className="text-gray-700 hover:text-sage-600">
                  help@ahycc.com
                </a>
              </div>
            </div>
            
            <div className="space-y-3">
              <Button 
                asChild 
                className="w-full bg-sage-600 hover:bg-sage-700 text-white h-12"
              >
                <Link href="https://ahealthieryoucounselingcenter.clientsecure.me">
                  Schedule Appointment
                </Link>
              </Button>
              
              <Button 
                asChild 
                variant="outline"
                className="w-full border-sage-600 text-sage-700 hover:bg-sage-50 h-12 flex items-center justify-center"
              >
                <Link href="/patient-portal" className="flex items-center">
                  <User className="h-4 w-4 mr-2" /> Access Patient Portal
                </Link>
              </Button>
            </div>
          </div>
          
          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-gray-600 hover:text-sage-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Column 3: Services */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">My Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.href}>
                  <Link 
                    href={service.href}
                    className="text-gray-600 hover:text-sage-600 transition-colors"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
            
            <h3 className="text-lg font-bold text-gray-900 mt-6 mb-4">Resources</h3>
            <ul className="space-y-2">
              {resources.map((resource) => (
                <li key={resource.href}>
                  <Link 
                    href={resource.href}
                    className="text-gray-600 hover:text-sage-600 transition-colors"
                  >
                    {resource.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Column 4: Profiles & Location */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Find Me On</h3>
            <div className="flex flex-wrap gap-4 mb-6">
              {socialProfiles.map((profile) => (
                <a 
                  key={profile.name}
                  href={profile.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white rounded-full p-3 border border-gray-200 hover:shadow-md transition-shadow flex items-center justify-center w-16 h-16"
                  aria-label={`Visit ${profile.name} profile`}
                >
                  <div className="relative w-10 h-10">
                    <Image
                      src={profile.logoSrc}
                      alt={profile.name}
                      fill
                      className="object-contain"
                      sizes="40px"
                    />
                  </div>
                </a>
              ))}
            </div>
            
            <h3 className="text-lg font-bold text-gray-900 mb-4">Location</h3>
            {/* Simple location card instead of Google Maps iframe */}
            <div className="h-48 rounded-lg overflow-hidden shadow-sm border border-gray-200 bg-white">
              <a 
                href={`https://maps.google.com/?q=${encodedAddress}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full w-full relative"
              >
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-sage-50 to-white">
                  <div className="text-center p-6 max-w-xs">
                    <div className="bg-sage-100 p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-sm">
                      <MapPin className="h-8 w-8 text-sage-600" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">A Healthier You Counseling Center</h3>
                    <p className="text-gray-700 mb-3 text-sm">{officeAddress}</p>
                    
                    <div className="inline-flex items-center px-4 py-2 rounded-md bg-sage-600 text-white text-sm font-medium hover:bg-sage-700 transition-colors shadow-sm">
                      View on Google Maps
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Footer */}
      <div className="bg-gray-100 py-6 border-t border-gray-200">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-sm text-gray-600">
                &copy; {currentYear} A Healthier You Counseling Center. All rights reserved.
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Kevin B. Stachowiak, MSW, LMSW | Licensed Masters Social Worker
              </p>
            </div>
            
            <div className="flex space-x-4">
              <Link 
                href="/privacy-policy"
                className="text-sm text-gray-600 hover:text-sage-600 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link 
                href="/terms-of-service"
                className="text-sm text-gray-600 hover:text-sage-600 transition-colors"
              >
                Terms of Service
              </Link>
              <Link 
                href="/sitemap.xml"
                className="text-sm text-gray-600 hover:text-sage-600 transition-colors"
              >
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
