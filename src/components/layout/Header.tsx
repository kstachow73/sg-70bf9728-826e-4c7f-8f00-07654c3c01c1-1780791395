
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X, ChevronDown, Calendar } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navItems = [
    {
      label: "About",
      href: "/about",
      children: [
        { label: "Our Practice", href: "/about" },
        { label: "Therapy Approaches", href: "/therapy-approaches" },
      ],
    },
    {
      label: "Services",
      href: "/services",
      children: [
        { label: "All Services", href: "/services" },
        { label: "Depression & Anxiety", href: "/services/depression-anxiety" },
        { label: "Transgender Care", href: "/services/transgender-care" },
      ],
    },
    {
      label: "Resources",
      href: "/resources",
      children: [
        { label: "All Resources", href: "/resources" },
        { label: "Michigan Resources", href: "/resources/michigan" },
        { label: "Mental Health Assessments", href: "/mental-health-assessments" },
        { label: "Client Documents", href: "/client-documents" },
      ],
    },
    {
      label: "For Providers",
      href: "/providers/referrals",
    },
    { label: "Insurance & Fees", href: "/insurance-fees" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-md py-2"
          : "bg-white py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <div className="relative h-12 w-12 mr-3">
              <Image 
                src="/ahycc-transparent-logo-mar6gb1g.png"
                alt="A Healthier You Counseling Center Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl text-gray-900 leading-tight">A Healthier You</span>
              <span className="text-sm text-gray-600">Counseling Center</span>
              <span className="text-xs text-amber-600 italic mt-0.5">Empowering you to thrive, not just survive</span>
            </div>
          </Link>

          {!isMobile ? (
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {navItems.map((item, index) => {
                if (item.children) {
                  return (
                    <DropdownMenu key={index}>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          className="flex items-center text-gray-700 hover:text-amber-600 hover:bg-amber-50/50 px-3 py-2 text-sm rounded-md"
                        >
                          {item.label}
                          <ChevronDown className="ml-1 h-3.5 w-3.5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        {item.children.map((child, childIndex) => (
                          <DropdownMenuItem key={childIndex} asChild>
                            <Link
                              href={child.href}
                              className="cursor-pointer w-full"
                            >
                              {child.label}
                            </Link>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  );
                }
                return (
                  <Button
                    key={index}
                    variant="ghost"
                    asChild
                    className="text-gray-700 hover:text-amber-600 hover:bg-amber-50/50 px-3 py-2 text-sm rounded-md"
                  >
                    <Link href={item.href}>{item.label}</Link>
                  </Button>
                );
              })}
            </nav>
          ) : null}

          <div className="flex items-center gap-3">
            <Button
              asChild
              className="bg-amber-500 hover:bg-amber-600 text-white hidden md:flex h-10 px-4 text-sm gap-2 rounded-md shadow-sm"
            >
              <Link href="/new-clients">
                <Calendar className="h-4 w-4" />
                <span>Schedule Appointment</span>
              </Link>
            </Button>

            {isMobile && (
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    aria-label="Menu"
                  >
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[85%] sm:w-[385px] p-0">
                  <div className="flex flex-col h-full">
                    <div className="p-4 border-b">
                      <div className="flex items-center justify-between">
                        <Link
                          href="/"
                          className="flex items-center"
                          onClick={() => setIsOpen(false)}
                        >
                          <div className="relative h-10 w-10 mr-2">
                            <Image 
                              src="/ahycc-transparent-logo-mar6gb1g.png"
                              alt="A Healthier You Counseling Center Logo"
                              fill
                              className="object-contain"
                            />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-bold text-base text-gray-900">
                              A Healthier You
                            </span>
                            <span className="text-xs text-gray-600">
                              Counseling Center
                            </span>
                          </div>
                        </Link>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setIsOpen(false)}
                          aria-label="Close menu"
                        >
                          <X className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex-1 overflow-auto py-4">
                      <nav className="flex flex-col space-y-1">
                        {navItems.map((item, index) => {
                          if (item.children) {
                            return (
                              <div key={index} className="flex flex-col">
                                <Link
                                  href={item.href}
                                  className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-amber-50"
                                  onClick={() => setIsOpen(false)}
                                >
                                  <span className="font-medium">{item.label}</span>
                                </Link>
                                <div className="ml-4 border-l border-gray-200 pl-4 space-y-1">
                                  {item.children.map((child, childIndex) => (
                                    <Link
                                      key={childIndex}
                                      href={child.href}
                                      className="block px-4 py-2 text-gray-600 hover:text-amber-600 hover:bg-amber-50/50"
                                      onClick={() => setIsOpen(false)}
                                    >
                                      {child.label}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            );
                          }
                          return (
                            <Link
                              key={index}
                              href={item.href}
                              className="px-4 py-3 text-gray-700 hover:bg-amber-50 font-medium"
                              onClick={() => setIsOpen(false)}
                            >
                              {item.label}
                            </Link>
                          );
                        })}
                      </nav>
                    </div>

                    <div className="p-4 border-t">
                      <Button
                        asChild
                        className="w-full bg-amber-500 hover:bg-amber-600 gap-2"
                      >
                        <Link
                          href="/new-clients"
                          onClick={() => setIsOpen(false)}
                        >
                          <Calendar className="h-4 w-4" />
                          <span>Schedule Appointment</span>
                        </Link>
                      </Button>
                      <div className="mt-4 text-center text-sm text-gray-500">
                        <p>Call us: (866) 227-2708</p>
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
