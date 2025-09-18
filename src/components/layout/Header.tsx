
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, Calendar, ChevronDown } from 'lucide-react';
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
      className={`fixed left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-white'
      }`} 
      role="banner"
      onKeyDown={handleKeyDown}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Desktop Navigation - Fixed visibility issue */}
          <nav 
            className="hidden md:flex items-center space-x-4 flex-1" 
            role="navigation" 
            aria-label="Main navigation"
          >
            {mainNavigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sage-700 hover:text-sage-900 focus:text-sage-900 font-medium transition-colors text-sm whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2 rounded-sm px-2 py-1"
                aria-label={`Navigate to ${item.label}`}
              >
                {item.label}
              </Link>
            ))}
            
            {/* More Dropdown */}
            <div className="relative group">
              <button 
                className="flex items-center text-sage-700 hover:text-sage-900 focus:text-sage-900 font-medium transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2 rounded-sm px-2 py-1"
                aria-expanded="false"
                aria-haspopup="true"
                aria-label="More navigation options"
              >
                More
                <ChevronDown className="ml-1 h-4 w-4" aria-hidden="true" />
              </button>
              <div 
                className="absolute top-full left-0 mt-2 w-64 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 z-50 border border-sage-100"
                role="menu"
                aria-label="Additional navigation options"
              >
                <div className="py-2 max-h-96 overflow-y-auto">
                  {moreMenuItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2 text-sm text-sage-700 hover:bg-sage-50 hover:text-sage-900 focus:bg-sage-50 focus:text-sage-900 transition-colors focus:outline-none"
                      role="menuitem"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePhoneClick}
              className="border-sage-300 text-sage-700 hover:bg-sage-50 focus:bg-sage-50 h-10 px-4 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2"
              aria-label="Call us at 866-227-2708"
            >
              <Phone className="h-4 w-4 mr-2" aria-hidden="true" />
              (866) 227-2708
            </Button>
            <Button
              size="sm"
              className="bg-sage-600 hover:bg-sage-700 focus:bg-sage-700 text-white h-10 px-6 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2"
              onClick={handleScheduleClick}
              aria-label="Schedule an appointment"
            >
              <Calendar className="h-4 w-4 mr-2" aria-hidden="true" />
              Schedule
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center justify-between w-full">
            <div className="text-lg font-semibold text-sage-700">A Healthier You</div>
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMenu}
              className="h-10 w-10 p-0 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2"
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
            className="md:hidden" 
            id="mobile-menu"
            role="navigation"
            aria-label="Mobile navigation"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-sage-100 max-h-96 overflow-y-auto">
              {/* Main Navigation */}
              {mainNavigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-3 py-3 text-sage-700 hover:text-sage-900 focus:text-sage-900 font-medium text-base border-b border-sage-50 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2 rounded-sm"
                  onClick={closeMenu}
                  aria-label={`Navigate to ${item.label}`}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Additional Pages */}
              <div className="border-t border-sage-200 pt-2 mt-2">
                <p className="px-3 py-2 text-sm font-semibold text-sage-900 uppercase tracking-wide">
                  More Pages
                </p>
                {moreMenuItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-3 py-2 text-sage-700 hover:text-sage-900 focus:text-sage-900 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2 rounded-sm"
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              
              {/* Mobile CTA Buttons */}
              <div className="border-t border-sage-200 pt-4 mt-4 space-y-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-sage-300 text-sage-700 hover:bg-sage-50 focus:bg-sage-50 h-12 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2"
                  onClick={() => {
                    handlePhoneClick();
                    closeMenu();
                  }}
                  aria-label="Call us at 866-227-2708"
                >
                  <Phone className="h-4 w-4 mr-2" aria-hidden="true" />
                  Call (866) 227-2708
                </Button>
                <Button
                  size="sm"
                  className="w-full bg-sage-600 hover:bg-sage-700 focus:bg-sage-700 text-white h-12 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2"
                  onClick={() => {
                    handleScheduleClick();
                    closeMenu();
                  }}
                  aria-label="Schedule an appointment"
                >
                  <Calendar className="h-4 w-4 mr-2" aria-hidden="true" />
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
