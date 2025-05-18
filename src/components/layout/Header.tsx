
import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, User } from "lucide-react";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const isMobile = useIsMobile();
  
  // Handle scroll event to change header appearance
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    // Add scroll event listener
    window.addEventListener("scroll", handleScroll);
    
    // Check initial scroll position
    handleScroll();
    
    // Clean up event listener
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  return (
    <header 
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-sm shadow-sm py-2" 
          : "bg-white py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="flex items-center justify-between">
          {/* Mobile Menu */}
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="mr-2">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <div className="flex items-center mb-6 mt-4">
                  <User className="h-5 w-5 text-amber-600 mr-2" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Kevin B. Stachowiak, MSW, LMSW</h3>
                    <p className="text-sm text-gray-600">Licensed Masters Social Worker</p>
                  </div>
                </div>
                <nav className="flex flex-col gap-4">
                  <Link href="/" className="text-lg font-medium px-2 py-2 rounded-md hover:bg-gray-100">
                    Home
                  </Link>
                  <Link href="/about" className="text-lg font-medium px-2 py-2 rounded-md hover:bg-gray-100">
                    About
                  </Link>
                  <Link href="/services" className="text-lg font-medium px-2 py-2 rounded-md hover:bg-gray-100">
                    Services
                  </Link>
                  <Link href="/insurance-fees" className="text-lg font-medium px-2 py-2 rounded-md hover:bg-gray-100">
                    Insurance & Fees
                  </Link>
                  <Link href="/resources" className="text-lg font-medium px-2 py-2 rounded-md hover:bg-gray-100">
                    Resources
                  </Link>
                  <Link href="/blog" className="text-lg font-medium px-2 py-2 rounded-md hover:bg-gray-100">
                    Blog
                  </Link>
                  <Link href="/faq" className="text-lg font-medium px-2 py-2 rounded-md hover:bg-gray-100">
                    FAQ
                  </Link>
                  <Link href="/contact" className="text-lg font-medium px-2 py-2 rounded-md hover:bg-gray-100">
                    Contact
                  </Link>
                  <div className="mt-4">
                    <AppointmentWidget />
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
          
          {/* Therapist Info - Desktop */}
          <div className="hidden lg:flex items-center">
            <div className="flex items-center">
              <User className="h-5 w-5 text-amber-600 mr-2" />
              <div>
                <h3 className="font-semibold text-gray-900">Kevin B. Stachowiak, MSW, LMSW</h3>
                <p className="text-xs text-gray-600">Licensed Masters Social Worker</p>
              </div>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            <Link href="/" className="px-3 py-2 text-gray-700 hover:text-amber-600 rounded-md text-sm font-medium">
              Home
            </Link>
            <Link href="/about" className="px-3 py-2 text-gray-700 hover:text-amber-600 rounded-md text-sm font-medium">
              About
            </Link>
            <Link href="/services" className="px-3 py-2 text-gray-700 hover:text-amber-600 rounded-md text-sm font-medium">
              Services
            </Link>
            <Link href="/insurance-fees" className="px-3 py-2 text-gray-700 hover:text-amber-600 rounded-md text-sm font-medium">
              Insurance & Fees
            </Link>
            <Link href="/resources" className="px-3 py-2 text-gray-700 hover:text-amber-600 rounded-md text-sm font-medium">
              Resources
            </Link>
            <Link href="/blog" className="px-3 py-2 text-gray-700 hover:text-amber-600 rounded-md text-sm font-medium">
              Blog
            </Link>
            <Link href="/faq" className="px-3 py-2 text-gray-700 hover:text-amber-600 rounded-md text-sm font-medium">
              FAQ
            </Link>
            <Link href="/contact" className="px-3 py-2 text-gray-700 hover:text-amber-600 rounded-md text-sm font-medium">
              Contact
            </Link>
          </nav>
          
          {/* CTA Button - Hidden on mobile, shown in sheet */}
          <div className="hidden lg:block">
            <AppointmentWidget />
          </div>
        </div>
      </div>
    </header>
  );
}
