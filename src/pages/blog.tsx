
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, User, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import NewsletterSignup from "@/components/newsletter/NewsletterSignup";

export default function BlogPage() {
  const blogPosts = [
    {
      id: "understanding-anxiety",
      title: "Understanding Anxiety: Common Symptoms and Coping Strategies",
      excerpt: "Anxiety is more than just feeling stressed or worried. Learn about the physical and emotional symptoms of anxiety and effective strategies to manage them.",
      date: "May 10, 2025",
      author: "Kevin B. Stachowiak, MSW, LMSW",
      image: "/images/blog/anxiety.jpg",
      category: "Anxiety"
    },
    {
      id: "depression-myths",
      title: "5 Common Myths About Depression Debunked",
      excerpt: "There are many misconceptions about depression that can prevent people from seeking help. Let's address some of the most common myths and set the record straight.",
      date: "April 22, 2025",
      author: "Kevin B. Stachowiak, MSW, LMSW",
      image: "/images/blog/depression.jpg",
      category: "Depression"
    },
    {
      id: "mindfulness-beginners",
      title: "Mindfulness for Beginners: Simple Practices for Daily Life",
      excerpt: "Mindfulness doesn't have to be complicated. Discover simple mindfulness practices that you can incorporate into your daily routine to reduce stress and increase well-being.",
      date: "April 5, 2025",
      author: "Kevin B. Stachowiak, MSW, LMSW",
      image: "/images/blog/mindfulness.jpg",
      category: "Mindfulness"
    },
    {
      id: "therapy-expectations",
      title: "What to Expect in Your First Therapy Session",
      excerpt: "Feeling nervous about starting therapy? This post walks you through what typically happens in a first session and how to prepare to get the most out of it.",
      date: "March 18, 2025",
      author: "Kevin B. Stachowiak, MSW, LMSW",
      image: "/images/blog/therapy.jpg",
      category: "Therapy"
    },
    {
      id: "boundaries-relationships",
      title: "Setting Healthy Boundaries in Relationships",
      excerpt: "Boundaries are essential for healthy relationships, but many people struggle with setting and maintaining them. Learn practical strategies for establishing boundaries that work for you.",
      date: "March 3, 2025",
      author: "Kevin B. Stachowiak, MSW, LMSW",
      image: "/images/blog/relationships.jpg",
      category: "Relationships"
    },
    {
      id: "grief-process",
      title: "Navigating the Grief Process: There's No 'Right Way' to Grieve",
      excerpt: "Grief is a highly individual experience, and there's no 'right way' to go through it. This post explores different aspects of grief and offers support for those experiencing loss.",
      date: "February 15, 2025",
      author: "Kevin B. Stachowiak, MSW, LMSW",
      image: "/images/blog/grief.jpg",
      category: "Grief"
    }
  ];

  const categories = [
    "All",
    "Anxiety",
    "Depression",
    "Mindfulness",
    "Therapy",
    "Relationships",
    "Grief",
    "Self-Care"
  ];

  // Schema markup data
  const pageData = {
    title: "Mental Health Blog | A Healthier You Counseling Center",
    description: "Insights, tips, and resources to support your mental health journey. Browse articles on anxiety, depression, mindfulness, and more.",
    url: "https://ahycc.com/blog"
  };

  return (
    <Layout>
      <SchemaMarkup type="WebPage" data={pageData} />
      
      <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Mental Health Blog</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Insights, tips, and resources to support your mental health journey. Browse articles on various topics related to mental wellness.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={index === 0 ? "default" : "outline"}
                className={index === 0 ? "bg-amber-600 hover:bg-amber-700" : "border-amber-300 text-amber-700 hover:bg-amber-50"}
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Card key={index} className="border-amber-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
                <div className="relative h-48 w-full bg-gray-200">
                  {/* Placeholder for blog post image */}
                  <div className="absolute inset-0 flex items-center justify-center bg-amber-100">
                    <span className="text-amber-600 font-medium">{post.category}</span>
                  </div>
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      <span>Kevin B. Stachowiak</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-base">
                    {post.excerpt}
                  </CardDescription>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="link" className="text-amber-600 p-0 flex items-center">
                    <Link href={`/blog/${post.id}`}>
                      Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Button variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-50 h-11 min-w-[180px]">
              Load More Articles
            </Button>
          </div>

          <div className="mt-16 max-w-3xl mx-auto">
            <NewsletterSignup />
          </div>

          <div className="mt-16 bg-amber-50 p-8 rounded-lg max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Need Personalized Support?</h3>
            <p className="text-lg text-gray-700 mb-6">
              While these articles provide general information, everyone's situation is unique. If you're struggling with mental health challenges, I'm here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AppointmentWidget />
              <Button asChild className="bg-amber-600 hover:bg-amber-700 h-11 min-w-[180px]">
                <Link href="/#contact">
                  Contact Me
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
