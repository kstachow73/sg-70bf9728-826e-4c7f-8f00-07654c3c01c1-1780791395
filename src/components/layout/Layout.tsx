
import Header from "./Header";
import Footer from "./Footer";
import dynamic from "next/dynamic";

// Dynamically import components with client-side state to prevent hydration errors
const AccessibilityMenu = dynamic(() => import("@/components/accessibility/AccessibilityMenu"), { ssr: false });

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" className="flex-grow">
        {children}
      </main>
      <Footer />
      <AccessibilityMenu />
    </div>
  );
}
