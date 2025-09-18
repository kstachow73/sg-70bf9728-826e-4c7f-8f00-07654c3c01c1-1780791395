import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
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

      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const handlePhoneClick = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.location.href = 'tel:8662272708';
    }
  }, []);

  const handleScheduleClick = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.open('https://ahealthieryoucounselingcenter.clientsecure.me', '_blank', 'noopener,noreferrer');
    }
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
  }, []);

  // Enhanced keyboard navigation
  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (event.key === 'Escape' && isMenuOpen) {
      setIsMenuOpen(false);
    }
  }, [isMenuOpen]);

  const navigationItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/telehealth', label: 'Telehealth' },
    { href: '/resources', label: 'Resources' },
    { href: '/blog', label: 'Blog' },
    { href: '/faq', label: 'FAQ' },
    { href: '/new-clients', label: 'New Clients' },
    { href: '/contact', label: 'Contact' }
  ];

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-white'
      }`}
      style={{ top: '120px' }}
      role="banner"
      onKeyDown={handleKeyDown}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center">
              <Image
                src="/ahycc-transparent-logo-mar6gb1g.png"
                alt="A Healthier You Counseling Center Logo"
                width={48}
                height={48}
                className="h-12 w-auto"
              />
            </Link>
            <div className="hidden sm:block">
              <h1 className="text-lg md:text-xl font-bold text-sage-800 leading-tight">
                A Healthier You Counseling Center
              </h1>
              <p className="text-sm text-sage-600 leading-tight">
                ...helping you thrive, not just survive...
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8" role="navigation" aria-label="Main navigation">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sage-700 hover:text-sage-900 focus:text-sage-900 font-medium transition-colors text-base whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2 rounded px-3 py-2"
                aria-label={`Navigate to ${item.label}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={handlePhoneClick}
                className="text-sage-600 hover:text-sage-700 p-2"
              >
                <Phone className="h-4 w-4 mr-1" />
                (866) 227-2708
              </Button>
              
              <Button
                size="sm"
                className="bg-sage-600 hover:bg-sage-700 focus:bg-sage-700 text-white h-10 px-4 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2"
                onClick={handleScheduleClick}
                aria-label="Schedule an appointment"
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
                onClick={toggleMenu}
                className="h-10 w-10 p-0"
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div 
          className="lg:hidden bg-white border-b border-sage-200 shadow-lg" 
          id="mobile-menu"
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="px-4 py-6 space-y-1 max-h-[80vh] overflow-y-auto">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-4 py-3 text-sage-700 hover:text-sage-900 focus:text-sage-900 font-medium text-lg border-b border-sage-50"
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
            
            {/* Mobile CTA Actions */}
            <div className="border-t border-sage-200 pt-6 mt-6 space-y-3">
              <Button
                variant="outline"
                size="lg"
                className="w-full h-12 text-base"
                onClick={() => {
                  handlePhoneClick();
                  closeMenu();
                }}
              >
                <Phone className="h-5 w-5 mr-3" />
                Call (866) 227-2708
              </Button>
              
              <Button
                size="lg"
                className="w-full bg-sage-600 hover:bg-sage-700 focus:bg-sage-700 text-white h-12 text-base"
                onClick={() => {
                  handleScheduleClick();
                  closeMenu();
                }}
              >
                <Calendar className="h-5 w-5 mr-3" />
                Schedule Appointment
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
