
import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import Logo from "@/components/layout/Logo";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-md py-2"
          : "bg-white/95 backdrop-blur-sm py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center" onClick={closeMenu}>
            <div className={`transition-all duration-300 ${isScrolled ? "scale-90" : "scale-100"}`}>
              <Logo />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            <Link
              href="/"
              className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/services"
              className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
            >
              Services
            </Link>
            <Link
              href="/about"
              className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
            >
              About
            </Link>
            <Link
              href="/therapy-approaches"
              className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
            >
              Therapy Approaches
            </Link>
            <Link
              href="/resources"
              className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
            >
              Resources
            </Link>
            <Link
              href="/insurance-fees"
              className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
            >
              Insurance & Fees
            </Link>
            <Link
              href="/headshot-editor"
              className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
            >
              Headshot Editor
            </Link>
            <Link
              href="/faq"
              className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
            >
              FAQ
            </Link>
            <Link
              href="/#contact"
              className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
            >
              Contact
            </Link>
            <div className="ml-2">
              <AppointmentWidget />
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMenu}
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

        {/* Mobile Navigation */}
        {isMenuOpen && isMobile && (
          <nav className="md:hidden pt-4 pb-6">
            <div className="flex flex-col space-y-3">
              <Link
                href="/"
                className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
                onClick={closeMenu}
              >
                Home
              </Link>
              <Link
                href="/services"
                className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
                onClick={closeMenu}
              >
                Services
              </Link>
              <Link
                href="/about"
                className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
                onClick={closeMenu}
              >
                About
              </Link>
              <Link
                href="/therapy-approaches"
                className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
                onClick={closeMenu}
              >
                Therapy Approaches
              </Link>
              <Link
                href="/resources"
                className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
                onClick={closeMenu}
              >
                Resources
              </Link>
              <Link
                href="/insurance-fees"
                className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
                onClick={closeMenu}
              >
                Insurance & Fees
              </Link>
              <Link
                href="/headshot-editor"
                className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
                onClick={closeMenu}
              >
                Headshot Editor
              </Link>
              <Link
                href="/faq"
                className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
                onClick={closeMenu}
              >
                FAQ
              </Link>
              <Link
                href="/#contact"
                className="px-3 py-2 text-gray-700 hover:text-amber-600 transition-colors"
                onClick={closeMenu}
              >
                Contact
              </Link>
              <div className="pt-2">
                <AppointmentWidget />
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
