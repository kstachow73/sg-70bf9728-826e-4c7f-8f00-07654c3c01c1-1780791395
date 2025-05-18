
import Link from "next/link";
import { Facebook, Linkedin, Instagram, MapPin } from "lucide-react";
import ClientOnly from "@/components/ClientOnly";
import Image from "next/image";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/services/depression-anxiety", label: "Depression & Anxiety" },
  { href: "/services/transgender-care", label: "Transgender Care" },
  { href: "/therapy-approaches", label: "Our Approach" },
  { href: "/new-clients", label: "New Clients" },
  { href: "/faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
  { href: "/resources", label: "Resources" },
  { href: "/resources/michigan", label: "Michigan Resources" },
  { href: "/insurance-fees", label: "Insurance & Fees" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
];

const socialLinks = [
  { href: "https://www.facebook.com/AHealthierYouCC/", icon: Facebook, label: "Facebook" },
  { href: "https://www.linkedin.com/company/ahealthieryoucc", icon: Linkedin, label: "LinkedIn" },
  { href: "https://www.instagram.com/ahealthieryoucc/", icon: Instagram, label: "Instagram" },
];

const profileLinks = [
  { 
    href: "https://www.psychologytoday.com/us/therapists/kevin-stachowiak-grand-blanc-mi", 
    label: "Psychology Today", 
    logoSrc: "/psychologytoday-matwj84l.webp",
    alt: "Psychology Today Profile"
  },
  { 
    href: "https://www.therapyden.com/therapist/kevin-stachowiak-grand-blanc-mi", 
    label: "TherapyDen", 
    logoSrc: "/therapyden-matwhv1e.webp",
    alt: "TherapyDen Profile"
  },
  { 
    href: "https://www.monarch.com/therapist/kevin-stachowiak-grand-blanc-mi", 
    label: "Monarch", 
    logoSrc: "/monarch-matwjlz8.webp",
    alt: "Monarch Profile"
  },
];

// Static copyright year to prevent hydration mismatch
const CURRENT_YEAR = "2025";

export default function Footer() {
  return (
    <footer className="bg-amber-50 text-gray-700 border-t border-amber-200">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-12 max-w-[2000px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Quick Links Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-amber-600 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact Us</h3>
            <address className="not-italic text-sm space-y-2">
              <p>10751 S. Saginaw Street, Suite L</p>
              <p>Grand Blanc, MI 48439</p>
              <p>
                Phone: <a href="tel:+18662272708" className="hover:text-amber-600 hover:underline">(866) 227-2708</a>
              </p>
              <p>
                Fax: (810) 207-5777
              </p>
              <p>
                Email: <a href="mailto:help@ahycc.com" className="hover:text-amber-600 hover:underline">help@ahycc.com</a>
              </p>
            </address>
            <div className="mt-4">
              <a 
                href="https://maps.google.com/?q=10751+S.+Saginaw+Street,+Suite+L,+Grand+Blanc,+MI+48439" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center text-amber-600 hover:text-amber-700"
              >
                <MapPin className="h-5 w-5 mr-1" />
                <span>View on Google Maps</span>
              </a>
            </div>
          </div>
          
          {/* Profiles & Social Media Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Find Us On</h3>
            <div className="flex space-x-4 mb-6">
              {profileLinks.map((profile) => (
                <a 
                  key={profile.label} 
                  href={profile.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label={`Visit our ${profile.label} profile`}
                  className="flex items-center justify-center h-10 w-10 rounded-full bg-white hover:bg-gray-100 transition-colors shadow-sm"
                >
                  <ClientOnly>
                    <Image 
                      src={profile.logoSrc} 
                      alt={profile.alt} 
                      width={24} 
                      height={24} 
                      className="object-contain"
                    />
                  </ClientOnly>
                </a>
              ))}
            </div>

            <h3 className="text-lg font-semibold text-gray-800 mb-4">Connect With Us</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${social.label}`}
                  className="text-gray-500 hover:text-amber-600 transition-colors"
                >
                  <social.icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Thinner Pride Flag Rainbow Divider with Subtle Animation */}
        <div className="relative mt-12 mb-8">
          <div className="h-1 rounded-full shadow-sm overflow-hidden">
            <div className="flex h-full">
              <div className="w-1/6 bg-red-500"></div>
              <div className="w-1/6 bg-orange-400"></div>
              <div className="w-1/6 bg-yellow-300"></div>
              <div className="w-1/6 bg-green-400"></div>
              <div className="w-1/6 bg-blue-500"></div>
              <div className="w-1/6 bg-purple-500"></div>
            </div>
          </div>
          <div 
            className="absolute top-0 left-0 w-full h-full"
            style={{
              background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0) 100%)",
              animation: "rainbow-shine 5s linear infinite",
              backgroundSize: "200% 100%"
            }}
          ></div>
          <style jsx>{`
            @keyframes rainbow-shine {
              0% { background-position: -200% 0; }
              100% { background-position: 200% 0; }
            }
          `}</style>
        </div>

        {/* Bottom Bar */}
        <div className="text-center text-xs">
          <p>
            &copy; {CURRENT_YEAR} A Healthier You Counseling Center, PLLC. All rights reserved.
          </p>
          <p className="mt-1">
            Website designed and developed by Softgen.
          </p>
          <p className="mt-2">
            If you are experiencing a mental health crisis, please call or text 988, or go to your nearest emergency room.
          </p>
          <p className="mt-1">
            This website is for informational purposes only and does not constitute medical advice or a therapist-client relationship.
          </p>
        </div>
      </div>
    </footer>
  );
}
