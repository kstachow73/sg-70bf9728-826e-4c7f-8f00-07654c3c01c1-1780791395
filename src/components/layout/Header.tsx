
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import AnnouncementBanner from "./AnnouncementBanner";
import ClientOnly from "@/components/ClientOnly";
import { useState, useEffect } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { 
    href: "/services", 
    label: "Services",
    dropdown: [
      { href: "/services/depression-anxiety", label: "Depression & Anxiety" },
      { href: "/services/transgender-care", label: "Transgender Care & Surgery Letters" },
    ]
  },
  { href: "/about", label: "About" },
  { href: "/therapy-approaches", label: "Our Approach" },
  { 
    href: "/resources", 
    label: "Resources",
    dropdown: [
      { href: "/resources/michigan", label: "Michigan Resources" },
    ]
  },
  { href: "/new-clients", label: "New Clients" },
  { href: "/faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  // Handle mobile detection on client side only
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  return (
    <>
      <AnnouncementBanner />
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 max-w-[2000px] items-center justify-between px-4 md:px-6 lg:px-8">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <div className="relative" style={{ width: isMobile ? "30px" : "40px", height: isMobile ? "30px" : "40px" }}>
              <img 
                src="/image-maskb6tt.webp" 
                alt="A Healthier You Counseling Center Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="hidden font-bold sm:inline-block text-lg">
              A Healthier You Counseling Center
            </span>
            <span className="font-bold sm:hidden text-base">AHYCC</span>
          </Link>
          <div className="flex items-center">
            <p className="text-sm text-muted-foreground mr-4 hidden md:block">Amanda S. Morgan, LMSW</p>
            <ClientOnly>
              {isMobile ? (
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="icon" className="lg:hidden">
                      <Menu className="h-6 w-6" />
                      <span className="sr-only">Toggle navigation menu</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right">
                    <nav className="grid gap-4 p-4">
                      {navItems.map((item) => (
                        item.dropdown ? (
                          <div key={item.label}>
                            <span className="font-medium text-foreground">{item.label}</span>
                            <div className="ml-4 mt-2 grid gap-2">
                              {item.dropdown.map((subItem) => (
                                <Link
                                  key={subItem.label}
                                  href={subItem.href}
                                  className="text-sm text-muted-foreground hover:text-foreground"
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
                            className="font-medium text-foreground hover:text-muted-foreground"
                          >
                            {item.label}
                          </Link>
                        )
                      ))}
                      <Button asChild className="w-full mt-4 bg-amber-500 hover:bg-amber-600">
                        <Link href="/#appointment">Book Appointment</Link>
                      </Button>
                    </nav>
                  </SheetContent>
                </Sheet>
              ) : (
                <nav className="hidden items-center gap-4 text-sm font-medium lg:flex">
                  {navItems.map((item) => (
                    item.dropdown ? (
                      <div key={item.label} className="relative group">
                        <Link
                          href={item.href}
                          className="text-foreground/80 transition-colors hover:text-foreground"
                        >
                          {item.label}
                        </Link>
                        <div className="absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-background ring-1 ring-black ring-opacity-5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-in-out invisible group-hover:visible">
                          <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                            {item.dropdown.map((subItem) => (
                              <Link
                                key={subItem.label}
                                href={subItem.href}
                                className="block px-4 py-2 text-sm text-foreground/80 hover:bg-muted hover:text-foreground"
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
                        className="text-foreground/80 transition-colors hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    )
                  ))}
                </nav>
              )}
              {!isMobile && (
                <Button asChild className="ml-6 bg-amber-500 hover:bg-amber-600 h-9 min-w-[150px]">
                  <Link href="/#appointment">Book Appointment</Link>
                </Button>
              )}
            </ClientOnly>
          </div>
        </div>
      </header>
    </>
  );
}
