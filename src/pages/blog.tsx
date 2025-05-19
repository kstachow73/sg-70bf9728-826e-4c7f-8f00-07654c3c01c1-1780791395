
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import BlogPost from "@/components/blog/BlogPost";
import BlogFilter from "@/components/blog/BlogFilter";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

// Blog data remains the same...

export default function BlogPage() {
  // State and filter logic remains the same...
  
  // Updated schema markup data to match ArticleData type
  const schemaData = {
    "@type": "Article",
    headline: "Mental Health Insights - A Healthier You Counseling Center Blog",
    description: "Evidence-based articles on mental health, therapy approaches, and wellness strategies from A Healthier You Counseling Center in Grand Blanc, Michigan.",
    image: "https://ahycc.com/images/blog-header.jpg",
    datePublished: new Date().toISOString(),
    url: "https://ahycc.com/blog",
    author: {
      "@type": "Person",
      name: "Tamara Grigsby, LMSW"
    },
    publisher: {
      "@type": "Organization",
      name: "A Healthier You Counseling Center",
      logo: {
        "@type": "ImageObject",
        url: "https://ahycc.com/logo.png"
      }
    }
  };

  return (
    <Layout>
      <SchemaMarkup type="Article" data={schemaData} />
      {/* Rest of the component remains the same */}
    </Layout>
  );
}
