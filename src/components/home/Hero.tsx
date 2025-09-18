"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  imageUrl: string;
  imageAlt: string;
}

export default function Hero({ title, subtitle, ctaText, ctaLink, imageUrl, imageAlt }: HeroProps) {
  return (
    <section className="relative bg-white overflow-hidden py-20 md:py-24 lg:py-32" style={{ marginTop: '120px' }}>
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="relative z-10 flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              {title}
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl leading-relaxed">
              {subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg text-lg px-8 py-6 h-14">
                <Link href={ctaLink}>
                  {ctaText}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6 h-14 border-2 border-gray-300 hover:border-gray-400">
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center items-center">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-100 to-teal-100 rounded-full -translate-x-4 -translate-y-4 opacity-80"></div>
              <Image
                src={imageUrl}
                alt={imageAlt}
                width={500}
                height={500}
                className="rounded-full object-cover shadow-2xl relative z-10 w-full h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}