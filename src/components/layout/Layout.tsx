
import dynamic from "next/dynamic";
import Footer from "./Footer";

// Import Header normally since we'll handle client components within it
const Header = dynamic(() => import("./Header"), { ssr: false });

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}
