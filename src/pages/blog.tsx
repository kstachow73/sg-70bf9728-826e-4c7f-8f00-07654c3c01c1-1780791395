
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

export default function BlogPage() {
  // Updated schema markup data with correct structure
  const schemaData = {
    "@type": "Article",
    headline: "Mental Health Insights - A Healthier You Counseling Center Blog",
    description: "Evidence-based articles on mental health, therapy approaches, and wellness strategies from A Healthier You Counseling Center in Grand Blanc, Michigan.",
    image: "https://ahycc.com/images/blog-header.jpg",
    datePublished: new Date().toISOString(),
    url: "https://ahycc.com/blog",
    author: {
      "@type": "Person",
      name: "Tamara Grigsby",
      url: "https://ahycc.com/about"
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
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Mental Health Insights & Resources
              </h1>
              <p className="text-xl text-gray-600">
                Evidence-based articles, practical tips, and expert guidance for your mental health journey.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Sidebar with filters */}
              <aside className="md:col-span-3">
                <BlogFilter
                  categories={[
                    "Depression",
                    "Anxiety",
                    "Gender Identity",
                    "Life Transitions",
                    "Relationships",
                    "Self-Care"
                  ]}
                  tags={[
                    "coping-skills",
                    "mindfulness",
                    "therapy-tips",
                    "mental-health",
                    "self-care",
                    "relationships",
                    "depression",
                    "anxiety",
                    "gender",
                    "lgbtq",
                    "michigan",
                    "resources"
                  ]}
                  onFilterChange={() => {}}
                />
              </aside>
              
              {/* Main content */}
              <main className="md:col-span-9">
                <div className="space-y-8">
                  {/* Featured post */}
                  <BlogPost
                    post={{
                      id: "1",
                      title: "Understanding and Managing Seasonal Depression in Michigan",
                      excerpt: "Learn about the unique challenges of seasonal affective disorder (SAD) in Michigan and effective strategies for managing symptoms.",
                      slug: "managing-seasonal-depression-michigan",
                      featuredImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
                      author: {
                        name: "Tamara Grigsby",
                        avatar: "/images/tamara-grigsby.jpg",
                        role: "LMSW, Therapist"
                      },
                      date: new Date().toISOString(),
                      readTime: "6 min",
                      categories: ["Depression", "Seasonal"],
                      tags: ["depression", "michigan", "seasonal", "mental-health"],
                      viewCount: 245,
                      likeCount: 18,
                      commentCount: 5,
                      isFeatured: true
                    }}
                  />
                  
                  {/* Regular posts grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Add more BlogPost components here */}
                  </div>
                </div>
              </main>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
