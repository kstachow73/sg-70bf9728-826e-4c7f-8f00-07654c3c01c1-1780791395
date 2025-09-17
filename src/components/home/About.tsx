
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";

interface AboutProps {
  title: string;
  bio: string;
  imageUrl: string;
  imageAlt: string;
}

export default function About({ title, bio, imageUrl, imageAlt }: AboutProps) {
  const specialties = [
    "Transgender Care",
    "Depression & Anxiety",
    "Mindfulness Practices",
    "Cognitive Behavioral Therapy (CBT)",
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-emerald-200 to-teal-200 rounded-lg blur-lg opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={600}
              height={600}
              className="rounded-lg shadow-xl relative"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {title}
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              {bio}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}