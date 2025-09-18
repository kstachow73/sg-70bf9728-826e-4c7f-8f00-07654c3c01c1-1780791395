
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
      }`} 
      role="banner"
      onKeyDown={handleKeyDown}
    >
      {/* TOP HEADER BAR - Logo, Clinic Name/Motto, Your Photo & Phone */}
      <div className="border-b border-sage-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            
            {/* LEFT: Logo + Clinic Name & Motto */}
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center">
                <Image
                  src="/ahycc-transparent-logo-mar6gb1g.png"
                  alt="A Healthier You Counseling Center Logo"
                  width={60}
                  height={60}
                  className="h-12 w-auto md:h-14"
                />
              </Link>
              <div className="hidden sm:block">
                <h1 className="text-xl md:text-2xl font-bold text-sage-800 leading-tight">
                  A Healthier You Counseling Center
                </h1>
                <p className="text-sm md:text-base text-sage-600 leading-tight">
                  ...helping you thrive, not just survive...
                </p>
              </div>
            </div>

            {/* RIGHT: Your Photo & Phone */}
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-sage-800">Kevin B. Stachowiak, LMSW</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handlePhoneClick}
                    className="text-sage-600 hover:text-sage-700 p-0 h-auto font-normal"
                  >
                    <Phone className="h-4 w-4 mr-1" />
                    (866) 227-2708
                  </Button>
                </div>
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-sage-200">
                  <Image
                    src="/kevin-badge-pic-masmn2ft.jpg"
                    alt="Kevin B. Stachowiak, LMSW"
                    width={56}
                    height={56}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Mobile: Just phone and hamburger */}
              <div className="md:hidden flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handlePhoneClick}
                  className="text-sage-600 hover:text-sage-700 p-2"
                >
                  <Phone className="h-5 w-5" />
                </Button>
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
      </div>

      {/* SEPARATE NAVIGATION MENU BAR */}
      <div className="hidden md:block bg-sage-50 border-b border-sage-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-center space-x-8 py-3" role="navigation" aria-label="Main navigation">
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
                <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${isMoreMenuOpen ? 'rotate-180' : ''}`} />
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
            
            {/* Schedule Button in Nav Bar */}
            <Button
              size="sm"
              className="bg-sage-600 hover:bg-sage-700 focus:bg-sage-700 text-white h-10 px-6 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2 ml-4"
              onClick={handleScheduleClick}
              aria-label="Schedule an appointment"
            >
              <Calendar className="h-4 w-4 mr-2" />
              Schedule
            </Button>
          </nav>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div 
          className="md:hidden bg-white border-b border-sage-200 shadow-lg" 
          id="mobile-menu"
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="px-4 py-6 space-y-1 max-h-[80vh] overflow-y-auto">
            {/* Main Navigation */}
            <div className="space-y-1">
              {mainNavigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-4 py-3 text-sage-700 hover:text-sage-900 focus:text-sage-900 font-medium text-lg border-b border-sage-50"
                  onClick={closeMenu}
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
                    className="block px-4 py-2 text-sage-700 hover:text-sage-900 focus:text-sage-900 text-base"
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            
            {/* Mobile CTA Button */}
            <div className="border-t border-sage-200 pt-6 mt-6">
              <Button
                size="lg"
                className="w-full bg-sage-600 hover:bg-sage-700 focus:bg-sage-700 text-white h-14 text-lg"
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