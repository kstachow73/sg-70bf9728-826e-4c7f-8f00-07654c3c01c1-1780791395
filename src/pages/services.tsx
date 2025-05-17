
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, Users, Clock, Sparkles, Heart } from "lucide-react";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import Link from "next/link";
import MetaTags from "@/components/seo/MetaTags";

export default function ServicesPage() {
  return (
    <Layout>
      <MetaTags 
        title="Therapy Services | A Healthier You Counseling Center"
        description="Specialized therapy for depression, anxiety, and other mental health concerns in Grand Blanc, Michigan. Evidence-based care tailored to your unique needs."
      />
      
      <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          {/* Rest of the component remains the same */}
        </div>
      </section>
    </Layout>
  );
}
