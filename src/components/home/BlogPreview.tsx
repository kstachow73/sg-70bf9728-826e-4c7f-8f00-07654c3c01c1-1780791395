
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CalendarDays, Clock, ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";
import BlogImage from "@/components/blog/BlogImage";
import { formatShortDate } from "@/utils/dateUtils";
import ErrorBoundary from "@/components/ErrorBoundary";
import dynamic from "next/dynamic";

// Sample blog post data
const featuredPosts = [
  {
    id: "1",
    title: "Understanding and Managing Seasonal Depression in Michigan",
    excerpt: "Learn about the unique challenges of seasonal affective disorder (SAD) in Michigan and effective strategies for managing symptoms.",
    slug: "managing-seasonal-depression-michigan",
    featuredImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
    author: {
      name: "Kevin B. Stachowiak",
      avatar: "/portrait-bottom-right-maspdqw7.png",
      role: "MSW, LMSW, Therapist"
    },
    date: new Date().toISOString(),
    readTime: "6 min",
    categories: ["Depression", "Seasonal"],
    tags: ["depression", "michigan", "seasonal", "mental-health"]
  },
  {
    id: "2",
    title: "5 Evidence-Based Techniques for Managing Anxiety",
    excerpt: "Discover practical, research-backed strategies to reduce anxiety symptoms and regain control of your thoughts and emotions.",
    slug: "evidence-based-anxiety-techniques",
    featuredImage: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88",
    author: {
      name: "Kevin B. Stachowiak",
      avatar: "/portrait-bottom-right-maspdqw7.png",
      role: "MSW, LMSW, Therapist"
    },
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    readTime: "8 min",
    categories: ["Anxiety"],
    tags: ["anxiety", "coping-skills", "mental-health", "therapy-tips"]
  },
  {
    id: "3",
    title: "Supporting Your Transgender Child: A Guide for Parents",
    excerpt: "Practical advice and resources for parents looking to provide a supportive environment for their transgender or gender-questioning child.",
    slug: "supporting-transgender-child-guide",
    featuredImage: "https://images.unsplash.com/photo-1560807707-8cc77767d783",
    author: {
      name: "Kevin B. Stachowiak",
      avatar: "/portrait-bottom-right-maspdqw7.png",
      role: "MSW, LMSW, Therapist"
    },
    date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    readTime: "10 min",
    categories: ["Gender Identity", "Parenting"],
    tags: ["transgender", "parenting", "support", "gender", "lgbtq"]
  }
];

export default function BlogPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="h-5 w-5 text-sage-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Mental Health Insights</h2>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl">
              Evidence-based articles and practical guidance for your mental health journey.
            </p>
          </div>
          <Button 
            asChild 
            className="mt-4 md:mt-0 bg-sage-600 hover:bg-sage-700 text-white"
          >
            <Link href="/blog" className="flex items-center gap-2">
              View All Articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPosts.map((post) => (
            <ErrorBoundary key={post.id} componentName="Blog Preview Card">
              <Card className="overflow-hidden h-full flex flex-col">
                <div className="aspect-video relative">
                  <BlogImage
                    src={post.featuredImage}
                    alt={post.title}
                    className="w-full h-full"
                  />
                  <div className="absolute top-2 right-2">
                    {post.categories.map((category) => (
                      <Badge key={category} className="bg-white/80 text-gray-800 hover:bg-white ml-2">
                        {category}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={post.author.avatar} alt={post.author.name} />
                        <AvatarFallback>{post.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium">{post.author.name}</span>
                    </div>
                    <div className="flex items-center text-gray-500 text-sm">
                      <CalendarDays className="h-3 w-3 mr-1" />
                      <span>{formatShortDate(post.date)}</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl line-clamp-2">{post.title}</CardTitle>
                </CardHeader>
                
                <CardContent className="pb-2 flex-grow">
                  <p className="text-gray-600 line-clamp-3">{post.excerpt}</p>
                </CardContent>
                
                <CardFooter className="flex justify-between pt-4 border-t mt-auto">
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{post.readTime} read</span>
                  </div>
                  
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/blog/${post.slug}`}>
                      Read More
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </ErrorBoundary>
          ))}
        </div>
        
        <div className="mt-12 bg-sage-50 p-8 rounded-xl border border-sage-200 max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="bg-white p-4 rounded-full">
              <BookOpen className="h-12 w-12 text-sage-600" />
            </div>
            <div className="flex-grow text-center md:text-left">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Subscribe to Our Blog</h3>
              <p className="text-gray-600 mb-4">
                Get the latest mental health insights, practical tips, and resources delivered directly to your inbox.
              </p>
              <Button asChild size="lg" className="bg-sage-600 hover:bg-sage-700 text-white h-12 px-8 text-base font-medium">
                <Link href="/blog">
                  Explore Our Blog
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
