
import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import Logo from "@/components/layout/Logo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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
    { 
      name: "Services", 
      href: "/services",
      dropdown: [
        { name: "Depression & Anxiety", href: "/services#depression-anxiety" },
        { name: "Individual Therapy", href: "/services#individual" },
        { name: "Family Therapy", href: "/services#family" },
        { name: "Telehealth Services", href: "/services#telehealth" },
      ]
    },
    { name: "About", href: "/about" },
    { 
      name: "Resources", 
      href: "/resources",
      dropdown: [
        { name: "Mental Health Articles", href: "/resources" },
        { name: "Self-Assessments", href: "/mental-health-assessments" },
        { name: "Recommended Books", href: "/resources#reading-list" },
        { name: "Coping Skills", href: "/resources#anxiety" },
      ]
    },
    { name: "Insurance", href: "/insurance-fees" },
    { name: "New Clients", href: "/new-clients" },
    { name: "FAQ", href: "/faq" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <header className={`sticky top-0 z-50 w-full border-b border-amber-100 backdrop-blur-md transition-all duration-300 ${scrolled ? "bg-white shadow-sm" : "bg-white/80"}`}>
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <div className={`transition-all duration-300 ${scrolled ? "scale-75" : ""}`}>
              <Logo />
            </div>
          </div>

          <nav className="hidden lg:flex items-center">
            <ul className="flex space-x-1">
              {navigation.map((item) => (
                <li key={item.name}>
                  {item.dropdown ? (
                    <DropdownMenu>
                      <DropdownMenuTrigger className="flex items-center text-gray-700 hover:text-amber-600 font-medium transition-colors px-3 py-2 whitespace-nowrap">
                        {item.name} <ChevronDown className="ml-1 h-4 w-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="center" className="w-56">
                        {item.dropdown.map((dropdownItem) => (
                          <DropdownMenuItem key={dropdownItem.name} asChild className="py-2">
                            <Link href={dropdownItem.href} className="w-full">
                              {dropdownItem.name}
                            </Link>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-gray-700 hover:text-amber-600 font-medium transition-colors px-3 py-2 block whitespace-nowrap"
                    >
                      {item.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center space-x-4">
            <a
              href="tel:+18662272708"
              className="hidden md:flex items-center text-gray-700 hover:text-amber-600 font-medium"
            >
              <Phone className="h-4 w-4 mr-2" />
              <span className="whitespace-nowrap">(866) 227-2708</span>
            </a>
            <div className="hidden md:block">
              <AppointmentWidget />
            </div>

            <Button 
              asChild
              variant="outline" 
              className="hidden md:flex border-amber-300 text-amber-700 hover:bg-amber-50 h-11"
            >
              <Link href="https://ahealthieryoucounselingcenter.clientsecure.me" target="_blank" rel="noopener noreferrer">
                Client Portal
              </Link>
            </Button>

            {isMobile && (
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="lg:hidden border-amber-200">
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
                    <nav className="flex flex-col space-y-4 py-6 flex-1 overflow-y-auto">
                      {navigation.map((item) => (
                        item.dropdown ? (
                          <div key={item.name} className="space-y-2">
                            <div className="font-medium text-gray-900 text-lg">{item.name}</div>
                            <div className="pl-4 space-y-2 border-l-2 border-amber-200">
                              {item.dropdown.map((dropdownItem) => (
                                <Link
                                  key={dropdownItem.name}
                                  href={dropdownItem.href}
                                  className="block text-gray-700 hover:text-amber-600 transition-colors"
                                  onClick={() => setIsOpen(false)}
                                >
                                  {dropdownItem.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <Link
                            key={item.name}
                            href={item.href}
                            className="text-gray-700 hover:text-amber-600 font-medium text-lg transition-colors"
                            onClick={() => setIsOpen(false)}
                          >
                            {item.name}
                          </Link>
                        )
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
                      <Button 
                        asChild
                        variant="outline" 
                        className="w-full border-amber-300 text-amber-700 hover:bg-amber-50"
                        onClick={() => setIsOpen(false)}
                      >
                        <Link href="https://ahealthieryoucounselingcenter.clientsecure.me" target="_blank" rel="noopener noreferrer">
                          Client Portal
                        </Link>
                      </Button>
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
