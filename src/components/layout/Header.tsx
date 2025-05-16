
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X, Phone, Calendar } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Header() {
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/#services" },
    { name: "About", href: "/#about" },
    { name: "Resources", href: "/resources" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-amber-100 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-amber-600 text-white p-1.5 rounded">
                <span className="font-bold text-xl">AHY</span>
              </div>
              <div>
                <span className="text-xl font-bold text-gray-900">A Healthier You</span>
                <span className="hidden md:inline-block text-xl font-bold text-gray-900"> Counseling Center</span>
              </div>
            </Link>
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
              href="tel:+18107717624"
              className="hidden md:flex items-center text-gray-700 hover:text-amber-600 font-medium"
            >
              <Phone className="h-4 w-4 mr-2" />
              (810) 771-7624
            </a>
            <Button asChild className="hidden md:inline-flex bg-amber-600 hover:bg-amber-700">
              <a href="https://ahealthieryoucounselingcenter.clientsecure.me/" target="_blank" rel="noopener noreferrer" className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Appointment
              </a>
            </Button>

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
                      <Link href="/" className="flex items-center space-x-2" onClick={() => setIsOpen(false)}>
                        <div className="bg-amber-600 text-white p-1.5 rounded">
                          <span className="font-bold text-xl">AHY</span>
                        </div>
                        <span className="text-xl font-bold text-gray-900">A Healthier You</span>
                      </Link>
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
                        href="tel:+18107717624"
                        className="flex items-center text-gray-700 hover:text-amber-600 font-medium"
                        onClick={() => setIsOpen(false)}
                      >
                        <Phone className="h-4 w-4 mr-2" />
                        (810) 771-7624
                      </a>
                      <Button asChild className="w-full bg-amber-600 hover:bg-amber-700" onClick={() => setIsOpen(false)}>
                        <a href="https://ahealthieryoucounselingcenter.clientsecure.me/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                          <Calendar className="h-4 w-4 mr-2" />
                          Schedule Appointment
                        </a>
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
