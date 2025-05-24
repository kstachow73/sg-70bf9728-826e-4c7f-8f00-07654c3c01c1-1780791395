
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import Logo from './Logo';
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
    { href: '/resources', label: 'Resources' },
    { href: '/blog', label: 'Blog' },
    { href: '/reviews', label: 'Reviews' },
    { href: '/contact', label: 'Contact' }
  ];

  const toolsItems = [
    { href: '/client-intake', label: 'Client Intake' },
    { href: '/insurance-verification', label: 'Insurance Check' },
    { href: '/mood-assessment', label: 'Mental Health Assessment' },
    { href: '/progress-tracker', label: 'Progress Tracker' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <Logo className={`transition-all duration-300 ${
                isScrolled ? 'h-8 w-8' : 'h-10 w-10'
              }`} />
              <div className="hidden sm:block">
                <h1 className={`font-bold text-sage-900 transition-all duration-300 ${
                  isScrolled ? 'text-lg' : 'text-xl'
                }`}>
                  A Healthier You Counseling Center
                </h1>
                <p className="text-sm text-sage-600">Kevin B. Stachowiak, LMSW</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sage-700 hover:text-sage-900 font-medium transition-colors"
              >
                {item.label}
              </Link>
            ))}
            
            {/* Tools Dropdown */}
            <div className="relative group">
              <button className="text-sage-700 hover:text-sage-900 font-medium transition-colors">
                Tools
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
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
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePhoneClick}
            >
              <Phone className="h-4 w-4 mr-2" />
              (866) 227-2708
            </Button>
            <Button
              size="sm"
              className="bg-sage-600 hover:bg-sage-700"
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
              
              {/* Mobile Tools Section */}
              <div className="border-t pt-2 mt-2">
                <p className="px-3 py-1 text-sm font-semibold text-sage-900">Tools</p>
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
                  className="w-full"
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
                  className="w-full bg-sage-600 hover:bg-sage-700"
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
