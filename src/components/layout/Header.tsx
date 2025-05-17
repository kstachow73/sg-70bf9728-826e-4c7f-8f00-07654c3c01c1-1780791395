
import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X, Phone } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import Logo from "@/components/layout/Logo";

export default function Header() {
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll position to apply different styling
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/#services" },
    { name: "About", href: "/#about" },
    { name: "Resources", href: "/resources" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <header className={`sticky top-0 z-50 w-full border-b border-amber-100 backdrop-blur-md transition-all duration-300 ${scrolled ? "bg-white shadow-sm" : "bg-white/80"}`}>
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <div className={`transition-all duration-300 ${scrolled ? "scale-90" : ""}`}>
              <Logo />
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-amber-600 font-medium transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <a
              href="tel:+18662272708"
              className="hidden md:flex items-center text-gray-700 hover:text-amber-600 font-medium"
            >
              <Phone className="h-4 w-4 mr-2" />
              (866) 227-2708
            </a>
            <div className="hidden md:block">
              <AppointmentWidget />
            </div>

            {isMobile && (
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="md:hidden border-amber-200">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                  <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between border-b border-amber-100 py-4">
                      <div onClick={() => setIsOpen(false)}>
                        <Logo />
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                        <X className="h-6 w-6" />
                        <span className="sr-only">Close menu</span>
                      </Button>
                    </div>
                    <nav className="flex flex-col space-y-6 py-6 flex-1">
                      {navigation.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="text-gray-700 hover:text-amber-600 font-medium text-lg transition-colors"
                          onClick={() => setIsOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </nav>
                    <div className="border-t border-amber-100 py-6 space-y-4">
                      <a
                        href="tel:+18662272708"
                        className="flex items-center text-gray-700 hover:text-amber-600 font-medium"
                        onClick={() => setIsOpen(false)}
                      >
                        <Phone className="h-4 w-4 mr-2" />
                        (866) 227-2708
                      </a>
                      <div onClick={() => setIsOpen(false)}>
                        <AppointmentWidget />
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
