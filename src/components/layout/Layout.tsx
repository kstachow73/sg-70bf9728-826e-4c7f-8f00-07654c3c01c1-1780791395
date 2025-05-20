
import { ReactNode } from "react";
import Head from "next/head";
import dynamic from "next/dynamic";
import AnnouncementBanner from "@/components/layout/AnnouncementBanner";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

interface LayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
}

export default function Layout({ 
  children,
  title = "A Healthier You Counseling Center | Mental Health Services in Grand Blanc, MI",
  description = "Professional mental health therapy services in Grand Blanc, Michigan. Specializing in depression, anxiety, and LGBTQ+ affirming care."
}: LayoutProps) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      
      <div className="flex flex-col min-h-screen">
        <AnnouncementBanner />
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </div>
    </>
  );
}
