
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, Calendar, ChevronDown } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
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
    setIsMoreMenuOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
  }, []);

  const toggleMoreMenu = useCallback(() => {
    setIsMoreMenuOpen(prev => !prev);
  }, []);

  // Enhanced keyboard navigation
  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (event.key === 'Escape' && (isMenuOpen || isMoreMenuOpen)) {
      setIsMenuOpen(false);
      setIsMoreMenuOpen(false);
    }
  }, [isMenuOpen, isMoreMenuOpen]);

  const mainNavigationItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/telehealth', label: 'Telehealth' },
    { href: '/resources', label: 'Resources' },
    { href: '/blog', label: 'Blog' },
    { href: '/faq', label: 'FAQ' },
    { href: '/new-clients', label: 'New Clients' }
  ];

  const moreMenuItems = [
    { href: '/mental-health-assessments', label: 'Mental Health Assessments' },
    { href: '/client-portal', label: 'Client Portal' },
    { href: '/wellness-dashboard', label: 'Wellness Dashboard' },
    { href: '/therapy-approaches', label: 'Therapy Approaches' },
    { href: '/reviews', label: 'Reviews' },
    { href: '/insurance-fees', label: 'Insurance & Fees' },
    { href: '/credentials', label: 'Credentials' },
    { href: '/privacy-policy', label: 'Privacy Policy' },
    { href: '/terms-of-service', label: 'Terms of Service' },
    { href: '/client-intake', label: 'Client Intake Form' },
    { href: '/insurance-verification', label: 'Insurance Verification' },
    { href: '/progress-tracker', label: 'Progress Tracker' },
    { href: '/#contact', label: 'Contact' }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-white'
      } border-b border-sage-100`} 
      role="banner"
      onKeyDown={handleKeyDown}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo/Brand - Always visible */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <Image
                src="/ahycc-transparent-logo-mar6gb1g.png"
                alt="A Healthier You Counseling Center Logo"
                width={50}
                height={50}
                className="h-12 w-auto"
              />
              <div className="hidden sm:block">
                <div className="text-xl font-bold text-sage-800">A Healthier You</div>
                <div className="text-sm text-sage-600">Counseling Center</div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation - Fixed to show on medium screens instead of large only */}
          <nav 
            className="hidden md:flex items-center space-x-6 flex-1 justify-center" 
            role="navigation" 
            aria-label="Main navigation"
          >
            {mainNavigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sage-700 hover:text-sage-900 focus:text-sage-900 font-medium transition-colors text-base whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2 rounded px-3 py-2"
                aria-label={`Navigate to ${item.label}`}
              >
                {item.label}
              </Link>
            ))}
            
            {/* More Dropdown */}
            <div className="relative">
              <button 
                className="flex items-center text-sage-700 hover:text-sage-900 focus:text-sage-900 font-medium transition-colors text-base focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2 rounded px-3 py-2"
                onClick={toggleMoreMenu}
                aria-expanded={isMoreMenuOpen}
                aria-haspopup="true"
                aria-label="More navigation options"
              >
                More
                <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${isMoreMenuOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {isMoreMenuOpen && (
                <div 
                  className="absolute top-full right-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-sage-100 z-50"
                  role="menu"
                  aria-label="Additional navigation options"
                >
                  <div className="py-2 max-h-96 overflow-y-auto">
                    {moreMenuItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-3 text-sm text-sage-700 hover:bg-sage-50 hover:text-sage-900 focus:bg-sage-50 focus:text-sage-900 transition-colors focus:outline-none"
                        role="menuitem"
                        onClick={closeMenu}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4 flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePhoneClick}
              className="border-sage-300 text-sage-700 hover:bg-sage-50 focus:bg-sage-50 h-11 px-4 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2"
              aria-label="Call us at 866-227-2708"
            >
              <Phone className="h-4 w-4 mr-2" aria-hidden="true" />
              (866) 227-2708
            </Button>
            <Button
              size="sm"
              className="bg-sage-600 hover:bg-sage-700 focus:bg-sage-700 text-white h-11 px-6 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2"
              onClick={handleScheduleClick}
              aria-label="Schedule an appointment"
            >
              <Calendar className="h-4 w-4 mr-2" aria-hidden="true" />
              Schedule
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMenu}
              className="h-12 w-12 p-0 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div 
            className="lg:hidden" 
            id="mobile-menu"
            role="navigation"
            aria-label="Mobile navigation"
          >
            <div className="px-2 pt-2 pb-6 space-y-1 bg-white border-t border-sage-100 shadow-lg max-h-[80vh] overflow-y-auto">
              {/* Main Navigation */}
              <div className="space-y-1">
                {mainNavigationItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-3 text-sage-700 hover:text-sage-900 focus:text-sage-900 font-medium text-lg border-b border-sage-50 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2 rounded-sm"
                    onClick={closeMenu}
                    aria-label={`Navigate to ${item.label}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              
              {/* Additional Pages */}
              <div className="border-t border-sage-200 pt-4 mt-4">
                <p className="px-4 py-2 text-sm font-semibold text-sage-900 uppercase tracking-wide">
                  More Pages
                </p>
                <div className="space-y-1">
                  {moreMenuItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2 text-sage-700 hover:text-sage-900 focus:text-sage-900 text-base focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2 rounded-sm"
                      onClick={closeMenu}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              
              {/* Mobile CTA Buttons */}
              <div className="border-t border-sage-200 pt-6 mt-6 space-y-4">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full border-sage-300 text-sage-700 hover:bg-sage-50 focus:bg-sage-50 h-14 text-lg focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2"
                  onClick={() => {
                    handlePhoneClick();
                    closeMenu();
                  }}
                  aria-label="Call us at 866-227-2708"
                >
                  <Phone className="h-5 w-5 mr-3" aria-hidden="true" />
                  Call (866) 227-2708
                </Button>
                <Button
                  size="lg"
                  className="w-full bg-sage-600 hover:bg-sage-700 focus:bg-sage-700 text-white h-14 text-lg focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2"
                  onClick={() => {
                    handleScheduleClick();
                    closeMenu();
                  }}
                  aria-label="Schedule an appointment"
                >
                  <Calendar className="h-5 w-5 mr-3" aria-hidden="true" />
                  Schedule Appointment
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Click outside to close more menu */}
      {isMoreMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsMoreMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  );
}