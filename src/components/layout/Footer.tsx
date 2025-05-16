
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-semibold text-blue-700 mb-4">Kevin B. Stachowiak, MSW, LMSW, CAADC</h3>
            <p className="text-gray-600 mb-4">
              Providing compassionate therapy for substance use disorders and mental health in Grand Blanc, Michigan. Clinical Director at Ascension Genesys Hospital with over 15 years of experience.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.linkedin.com/in/kstachowiak/" className="text-gray-500 hover:text-blue-600" target="_blank" rel="noopener noreferrer">
                <span className="sr-only">LinkedIn</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a href="https://www.psychologytoday.com/us/therapists/kevin-stachowiak-grand-blanc-mi/959978" className="text-gray-500 hover:text-blue-600" target="_blank" rel="noopener noreferrer">
                <span className="sr-only">Psychology Today</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-600 hover:text-blue-600">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-600 hover:text-blue-600">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 hover:text-blue-600">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-gray-600 hover:text-blue-600">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-blue-600">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-600 hover:text-blue-600">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact</h3>
            <address className="not-italic text-gray-600 space-y-2">
              <p>8469 S Saginaw St, Suite 1</p>
              <p>Grand Blanc, MI 48439</p>
              <p className="mt-4">
                <span className="block">Phone: (810) 771-7624</span>
                <span className="block">Email: kevin@ascension.org</span>
              </p>
              <p className="mt-4 text-sm">
                Michigan LMSW #6801100138<br />
                CAADC #C-13-47262<br />
                Accepting new clients
              </p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-500">
          <p>&copy; {currentYear} Kevin B. Stachowiak, MSW, LMSW, CAADC - All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
}
