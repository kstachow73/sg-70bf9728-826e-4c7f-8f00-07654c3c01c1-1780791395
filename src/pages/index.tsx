
import Layout from "@/components/layout/Layout";
import Hero from "@/components/home/Hero";
import VideoIntroduction from "@/components/home/VideoIntroduction";
import Services from "@/components/home/Services";
import About from "@/components/home/About";
import ClientJourney from "@/components/home/ClientJourney";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import ResourcesPreview from "@/components/home/ResourcesPreview";
import Contact from "@/components/home/Contact";
import Chatbot from "@/components/chatbot/Chatbot";

export default function Home() {
  return (
    <Layout>
      <Hero />
      <VideoIntroduction />
      <Services />
      <About />
      <ClientJourney />
      <Testimonials />
      <FAQ />
      <ResourcesPreview />
      <Contact />
      <Chatbot />
    </Layout>
  );
}
