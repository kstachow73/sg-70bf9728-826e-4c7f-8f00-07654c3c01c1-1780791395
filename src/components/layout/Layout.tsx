
import Header from "./Header";
import Footer from "./Footer";
import AnnouncementBanner from "./AnnouncementBanner";
import dynamic from "next/dynamic";
import { ReactNode } from "react";

// Dynamically import components with client-side state to prevent hydration errors
const AccessibilityMenu = dynamic(() => import("@/components/accessibility/AccessibilityMenu"), { 
  ssr: false,
  loading: () => null
});

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-to-content sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:p-4 focus:bg-white focus:text-sage-700 focus:outline-none focus:ring-2 focus:ring-sage-500">
        Skip to content
      </a>
      <AnnouncementBanner />
      <Header />
      <main id="main-content" className="flex-grow pt-32">
        {children}
      </main>
      <Footer />
      <AccessibilityMenu />
    </div>
  );
}
