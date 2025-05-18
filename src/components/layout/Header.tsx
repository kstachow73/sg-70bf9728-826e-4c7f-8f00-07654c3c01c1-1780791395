
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { Menu, ChevronDown } from "lucide-react";
import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import Image from "next/image";

// Import AnnouncementBanner dynamically
const AnnouncementBanner = dynamic(() => import("./AnnouncementBanner"), { ssr: false });

const navItems = [
  { href: "/", label: "Home" },
  { 
    href: "/services", 
    label: "Services",
    dropdown: [
      { href: "/services/depression-anxiety", label: "Depression & Anxiety" },
      { href: "/services/transgender-care", label: "Transgender Care" },
    ]
  },
  { href: "/about", label: "About" },
  { href: "/therapy-approaches", label: "Approach" },
  { 
    href: "/resources", 
    label: "Resources",
    dropdown: [
      { href: "/resources/michigan", label: "Michigan Resources" },
    ]
  },
  { href: "/insurance-fees", label: "Insurance" },
  { href: "/new-clients", label: "New-Clients" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

// Separate client component for navigation
function NavigationMenu({ isMobile }: { isMobile: boolean }) {
  return (
    <>
      {isMobile ? (
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden h-10 w-10 flex items-center justify-center">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <div className="flex items-center mb-8 mt-4">
              <Image 
                src="/ahycc-transparent-logo-mar6gb1g.png"
                alt="A Healthier You Counseling Center Logo"
                width={40}
                height={40}
                className="mr-3"
              />
              <div>
                <h2 className="font-semibold text-lg">A Healthier You</h2>
                <p className="text-xs text-muted-foreground">Counseling Center</p>
              </div>
            </div>
            <nav className="grid gap-5 p-2">
              {navItems.map((item) => (
                item.dropdown ? (
                  <div key={item.label} className="space-y-3">
                    <Link
                      href={item.href}
                      className="flex items-center justify-between font-medium text-lg text-foreground hover:text-amber-600 transition-colors"
                    >
                      {item.label}
                      <ChevronDown className="h-4 w-4 opacity-70" />
                    </Link>
                    <div className="ml-4 grid gap-2 border-l-2 border-amber-200 pl-4">
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.label}
                          href={subItem.href}
                          className="text-base text-muted-foreground hover:text-amber-600 transition-colors"
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="font-medium text-lg text-foreground hover:text-amber-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                )
              ))}
              <div className="mt-6 pt-6 border-t">
                <Button asChild className="w-full bg-amber-600 hover:bg-amber-700 text-white h-12 text-base shadow-sm">
                  <Link href="https://ahealthieryoucounselingcenter.clientsecure.me">Schedule Appointment</Link>
                </Button>
                <div className="mt-4 text-center text-sm text-muted-foreground">
                  <p>Call: <a href="tel:+18662272708" className="text-amber-600 hover:underline">(866) 227-2708</a></p>
                </div>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      ) : (
        <>
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              item.dropdown ? (
                <div key={item.label} className="relative group">
                  <Link
                    href={item.href}
                    className="flex items-center px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-amber-600 whitespace-nowrap"
                  >
                    {item.label}
                    <ChevronDown className="ml-1 h-4 w-4 opacity-70" />
                  </Link>
                  <div className="absolute left-0 mt-1 w-56 rounded-md shadow-lg bg-background ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ease-in-out z-50">
                    <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.label}
                          href={subItem.href}
                          className="block px-4 py-2 text-sm text-foreground/80 hover:bg-amber-50 hover:text-amber-600"
                          role="menuitem"
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-amber-600 whitespace-nowrap"
                >
                  {item.label}
                </Link>
              )
            ))}
          </nav>
          <Button asChild className="ml-4 bg-amber-600 hover:bg-amber-700 text-white h-10 px-5 text-sm font-medium shadow-sm">
            <Link href="https://ahealthieryoucounselingcenter.clientsecure.me">Schedule Appointment</Link>
          </Button>
        </>
      )}
    </>
  );
}

export default function Header() {
  // Handle mobile detection on client side only
  const [isMobile, setIsMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    window.addEventListener("scroll", handleScroll);
    
    return () => {
      window.removeEventListener("resize", checkScreenSize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <AnnouncementBanner />
      <header className={`sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-all duration-300 ${scrolled ? 'shadow-sm' : ''}`}>
        <div className="container mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 md:px-6 lg:px-8">
          <Link href="/" className="flex items-center space-x-3 flex-shrink-0">
            <div className={`relative transition-all duration-300 ${scrolled ? 'h-7 w-7' : 'h-8 w-8'} overflow-hidden flex-shrink-0`}>
              <Image 
                src="/ahycc-transparent-logo-mar6gb1g.png"
                alt="A Healthier You Counseling Center Logo"
                width={scrolled ? 28 : 32}
                height={scrolled ? 28 : 32}
                className="object-contain"
                priority
              />
            </div>
            <div className={`transition-all duration-300 ${scrolled ? 'scale-90 origin-left' : ''}`}>
              <span className="font-bold hidden md:inline-block text-base">
                A Healthier You Counseling Center
              </span>
              <span className="font-bold md:hidden text-base">AHYCC</span>
              <p className="text-xs text-muted-foreground hidden md:block">Kevin B. Stachowiak, MSW, LMSW</p>
            </div>
          </Link>
          <div className="flex items-center">
            <NavigationMenu isMobile={isMobile} />
          </div>
        </div>
      </header>
    </>
  );
}
