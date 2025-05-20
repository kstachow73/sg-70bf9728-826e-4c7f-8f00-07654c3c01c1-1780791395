
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { Menu, ChevronDown, BookOpen, User } from "lucide-react";
import dynamic from "next/dynamic";
import { useState, useEffect } from "react";

const AnnouncementBanner = dynamic(() => import("./AnnouncementBanner"), { ssr: false });

const navItems = [
  { href: "/", label: "Home" },
  { 
    href: "/services", 
    label: "Services",
    dropdown: [
      { href: "/services/depression-anxiety", label: "Depression & Anxiety" },
      { href: "/services/transgender-care", label: "Transgender Care" },
      { href: "/telehealth", label: "Telehealth" }
    ]
  },
  { href: "/about", label: "About" },
  { href: "/therapy-approaches", label: "Approach" },
  { href: "/blog", label: "Blog", highlight: true },
  { href: "/resources", label: "Resources" },
  { href: "/insurance-fees", label: "Insurance" },
  { href: "/new-clients", label: "New Clients" },
  { href: "/patient-portal", label: "Patient Portal", icon: User },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" }
];

function NavigationMenu({ isMobile }: { isMobile: boolean }) {
  return (
    <>
      {isMobile ? (
        <Sheet>
          <SheetTrigger asChild>
            <Button 
              variant="outline" 
              size="icon" 
              className="lg:hidden min-h-[44px] min-w-[44px]"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <nav className="grid gap-4 py-4">
              {navItems.map((item) => (
                item.dropdown ? (
                  <div key={item.label} className="space-y-3">
                    <Link
                      href={item.href}
                      className="flex items-center justify-between font-medium text-lg py-2 min-h-[44px]"
                    >
                      {item.label}
                      <ChevronDown className="h-4 w-4 opacity-70" />
                    </Link>
                    <div className="ml-4 grid gap-2 border-l-2 border-sage-200 pl-4">
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.label}
                          href={subItem.href}
                          className="text-base text-muted-foreground hover:text-sage-600 py-2 min-h-[44px]"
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
                    className={`font-medium text-lg hover:text-sage-600 py-2 min-h-[44px] ${
                      item.highlight ? "text-sage-600 flex items-center gap-2" : "flex items-center gap-2"
                    }`}
                  >
                    {item.highlight && <BookOpen className="h-4 w-4" />}
                    {item.icon && <item.icon className="h-4 w-4" />}
                    {item.label}
                    {item.highlight && <span className="text-xs bg-sage-100 text-sage-800 px-1.5 py-0.5 rounded-full">New</span>}
                  </Link>
                )
              ))}
              <Button 
                asChild 
                className="mt-4 bg-sage-600 hover:bg-sage-700 text-white min-h-[44px]"
              >
                <Link href="https://ahealthieryoucounselingcenter.clientsecure.me">
                  Schedule Appointment
                </Link>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      ) : (
        <div className="flex items-center space-x-4">
          <nav className="flex items-center space-x-1">
            {navItems.map((item) => (
              item.dropdown ? (
                <div key={item.label} className="relative group">
                  <Link
                    href={item.href}
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-sage-600 min-h-[44px]"
                  >
                    {item.label}
                    <ChevronDown className="ml-1 h-4 w-4 opacity-70" />
                  </Link>
                  <div className="absolute left-0 mt-1 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ease-in-out z-50">
                    <div className="py-1">
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.label}
                          href={subItem.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-sage-50 hover:text-sage-600 min-h-[44px]"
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
                  className={`px-3 py-2 text-sm font-medium min-h-[44px] flex items-center ${
                    item.highlight 
                      ? "text-sage-600 bg-sage-50 rounded-md flex items-center gap-1.5" 
                      : item.icon
                      ? "text-gray-700 hover:text-sage-600 flex items-center gap-1.5"
                      : "text-gray-700 hover:text-sage-600"
                  }`}
                >
                  {item.highlight && <BookOpen className="h-4 w-4" />}
                  {item.icon && <item.icon className="h-4 w-4" />}
                  {item.label}
                  {item.highlight && <span className="text-xs bg-sage-100 text-sage-800 px-1.5 py-0.5 rounded-full">New</span>}
                </Link>
              )
            ))}
          </nav>
          <Button 
            asChild 
            className="bg-sage-600 hover:bg-sage-700 text-white min-h-[44px]"
          >
            <Link href="https://ahealthieryoucounselingcenter.clientsecure.me">
              Schedule Appointment
            </Link>
          </Button>
        </div>
      )}
    </>
  );
}

export default function Header() {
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
      <header className={`sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 ${scrolled ? "shadow-sm" : ""}`}>
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-end">
            <NavigationMenu isMobile={isMobile} />
          </div>
        </div>
      </header>
    </>
  );
}
