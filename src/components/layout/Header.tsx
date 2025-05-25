
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 10);
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const handlePhoneClick = () => {
    if (typeof window !== 'undefined') {
      window.location.href = 'tel:8662272708';
    }
  };

  const handleScheduleClick = () => {
    if (typeof window !== 'undefined') {
      window.open('https://ahealthieryoucounselingcenter.clientsecure.me', '_blank');
    }
  };

  const navigationItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/telehealth', label: 'Telehealth' },
    { href: '/therapy-approaches', label: 'Approaches' },
    { href: '/resources', label: 'Resources' },
    { href: '/blog', label: 'Blog' },
    { href: '/faq', label: 'FAQ' },
    { href: '/#contact', label: 'Contact' }
  ];

  const patientInfoItems = [
    { href: '/new-clients', label: 'New Clients' },
    { href: '/insurance-fees', label: 'Insurance & Fees' },
    { href: '/credentials', label: 'Credentials' },
    { href: '/client-portal', label: 'Client Portal' },
    { href: '/privacy-policy', label: 'Privacy Policy' },
    { href: '/terms-of-service', label: 'Terms of Service' }
  ];

  const toolsItems = [
    { href: '/client-intake', label: 'Client Intake Form' },
    { href: '/insurance-verification', label: 'Insurance Verification' },
    { href: '/mood-assessment', label: 'Mental Health Assessment' },
    { href: '/progress-tracker', label: 'Progress Tracker' }
  ];

  return (
    <header className={`fixed left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-white'
    }`} style={{ top: '120px' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sage-700 hover:text-sage-900 font-medium transition-colors"
              >
                {item.label}
              </Link>
            ))}
            
            {/* Patient Info Dropdown */}
            <div className="relative group">
              <button className="text-sage-700 hover:text-sage-900 font-medium transition-colors">
                Patient Info
              </button>
              <div className="absolute top-full left-0 mt-2 w-52 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-2">
                  {patientInfoItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2 text-sm text-sage-700 hover:bg-sage-50 hover:text-sage-900"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Tools Dropdown */}
            <div className="relative group">
              <button className="text-sage-700 hover:text-sage-900 font-medium transition-colors">
                Tools
              </button>
              <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-2">
                  {toolsItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2 text-sm text-sage-700 hover:bg-sage-50 hover:text-sage-900"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/reviews"
              className="text-sage-700 hover:text-sage-900 font-medium transition-colors"
            >
              Reviews
            </Link>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePhoneClick}
              className="border-sage-300 text-sage-700 hover:bg-sage-50"
            >
              <Phone className="h-4 w-4 mr-2" />
              (866) 227-2708
            </Button>
            <Button
              size="sm"
              className="bg-sage-600 hover:bg-sage-700 text-white"
              onClick={handleScheduleClick}
            >
              <Calendar className="h-4 w-4 mr-2" />
              Schedule
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-3 py-2 text-sage-700 hover:text-sage-900 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              
              <Link
                href="/reviews"
                className="block px-3 py-2 text-sage-700 hover:text-sage-900 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Reviews
              </Link>
              
              {/* Mobile Patient Info Section */}
              <div className="border-t pt-2 mt-2">
                <p className="px-3 py-1 text-sm font-semibold text-sage-900">Patient Information</p>
                {patientInfoItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-3 py-2 text-sage-700 hover:text-sage-900"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              
              {/* Mobile Tools Section */}
              <div className="border-t pt-2 mt-2">
                <p className="px-3 py-1 text-sm font-semibold text-sage-900">Tools & Forms</p>
                {toolsItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-3 py-2 text-sage-700 hover:text-sage-900"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              
              {/* Mobile CTA Buttons */}
              <div className="border-t pt-4 mt-4 space-y-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-sage-300 text-sage-700 hover:bg-sage-50"
                  onClick={() => {
                    handlePhoneClick();
                    setIsMenuOpen(false);
                  }}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  (866) 227-2708
                </Button>
                <Button
                  size="sm"
                  className="w-full bg-sage-600 hover:bg-sage-700 text-white"
                  onClick={() => {
                    handleScheduleClick();
                    setIsMenuOpen(false);
                  }}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Appointment
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
