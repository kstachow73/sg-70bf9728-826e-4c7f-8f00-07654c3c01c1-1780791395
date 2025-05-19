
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

// Sample blog data
const blogPosts = [
  {
    id: "1",
    title: "Understanding Depression: Signs, Symptoms, and Treatment Options",
    excerpt: "Depression is more than just feeling sad. Learn about the signs, symptoms, and evidence-based treatments that can help you or a loved one.",
    slug: "understanding-depression",
    featuredImage: "https://images.unsplash.com/photo-1493836512294-502baa1986e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80",
    author: {
      name: "Tamara Grigsby",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=250&q=80",
      role: "LMSW, Therapist"
    },
    date: "2025-04-15",
    readTime: "8 min",
    categories: ["Mental Health"],
    tags: ["depression", "mental health", "therapy", "self-care"],
    viewCount: 1243,
    likeCount: 89,
    commentCount: 12,
    isFeatured: true
  },
  {
    id: "2",
    title: "5 Effective Strategies for Managing Anxiety in Daily Life",
    excerpt: "Practical techniques you can implement today to reduce anxiety symptoms and regain control of your thoughts and emotions.",
    slug: "managing-anxiety-strategies",
    featuredImage: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80",
    author: {
      name: "Tamara Grigsby",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=250&q=80",
      role: "LMSW, Therapist"
    },
    date: "2025-04-02",
    readTime: "6 min",
    categories: ["Anxiety"],
    tags: ["anxiety", "coping skills", "stress management", "mindfulness"],
    viewCount: 987,
    likeCount: 76,
    commentCount: 8
  },
  {
    id: "3",
    title: "The Role of Self-Compassion in Mental Health Recovery",
    excerpt: "How being kind to yourself can be a powerful tool in healing from depression, anxiety, and other mental health challenges.",
    slug: "self-compassion-mental-health",
    featuredImage: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80",
    author: {
      name: "Tamara Grigsby",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=250&q=80",
      role: "LMSW, Therapist"
    },
    date: "2025-03-20",
    readTime: "7 min",
    categories: ["Self-Care"],
    tags: ["self-compassion", "recovery", "mental health", "healing"],
    viewCount: 756,
    likeCount: 65,
    commentCount: 5
  },
  {
    id: "4",
    title: "Supporting a Loved One Through Depression: A Guide for Family and Friends",
    excerpt: "Practical advice for supporting someone with depression while also taking care of your own mental health.",
    slug: "supporting-loved-ones-depression",
    featuredImage: "https://images.unsplash.com/photo-1469571486292-b53601010b89?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80",
    author: {
      name: "Tamara Grigsby",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=250&q=80",
      role: "LMSW, Therapist"
    },
    date: "2025-03-10",
    readTime: "9 min",
    categories: ["Mental Health"],
    tags: ["depression", "family support", "caregiving", "relationships"],
    viewCount: 1089,
    likeCount: 92,
    commentCount: 14,
    isFeatured: true
  },
  {
    id: "5",
    title: "Understanding Gender Dysphoria: A Guide for Transgender Individuals and Allies",
    excerpt: "An exploration of gender dysphoria, its impact, and strategies for managing associated distress.",
    slug: "understanding-gender-dysphoria",
    featuredImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80",
    author: {
      name: "Tamara Grigsby",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=250&q=80",
      role: "LMSW, Therapist"
    },
    date: "2025-02-28",
    readTime: "10 min",
    categories: ["LGBTQ+"],
    tags: ["transgender", "gender dysphoria", "gender identity", "mental health"],
    viewCount: 876,
    likeCount: 81,
    commentCount: 9
  },
  {
    id: "6",
    title: "Navigating Major Life Transitions: Finding Stability in Change",
    excerpt: "Strategies for maintaining mental health and finding meaning during significant life changes like career shifts, relocations, or relationship changes.",
    slug: "navigating-life-transitions",
    featuredImage: "https://images.unsplash.com/photo-1490131784822-b4626a8ec96a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80",
    author: {
      name: "Tamara Grigsby",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=250&q=80",
      role: "LMSW, Therapist"
    },
    date: "2025-02-15",
    readTime: "8 min",
    categories: ["Life Transitions"],
    tags: ["life transitions", "change", "adaptation", "resilience"],
    viewCount: 654,
    likeCount: 58,
    commentCount: 7
  },
  {
    id: "7",
    title: "The Connection Between Physical and Mental Health: An Integrated Approach to Wellness",
    excerpt: "How physical activity, nutrition, and sleep impact mental health, and practical ways to improve both simultaneously.",
    slug: "physical-mental-health-connection",
    featuredImage: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80",
    author: {
      name: "Tamara Grigsby",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=250&q=80",
      role: "LMSW, Therapist"
    },
    date: "2025-01-30",
    readTime: "7 min",
    categories: ["Wellness"],
    tags: ["physical health", "mental health", "exercise", "nutrition", "sleep"],
    viewCount: 789,
    likeCount: 72,
    commentCount: 6
  },
  {
    id: "8",
    title: "Building Resilience: How to Bounce Back from Life's Challenges",
    excerpt: "Practical strategies for developing resilience and maintaining mental well-being during difficult times.",
    slug: "building-resilience",
    featuredImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80",
    author: {
      name: "Tamara Grigsby",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=250&q=80",
      role: "LMSW, Therapist"
    },
    date: "2025-01-15",
    readTime: "6 min",
    categories: ["Mental Health"],
    tags: ["resilience", "coping skills", "adversity", "mental strength"],
    viewCount: 932,
    likeCount: 84,
    commentCount: 11
  },
  {
    id: "9",
    title: "Michigan Mental Health Resources: A Comprehensive Guide",
    excerpt: "A detailed overview of mental health resources available in Michigan, including crisis services, support groups, and treatment options.",
    slug: "michigan-mental-health-resources",
    featuredImage: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80",
    author: {
      name: "Tamara Grigsby",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=250&q=80",
      role: "LMSW, Therapist"
    },
    date: "2024-12-20",
    readTime: "11 min",
    categories: ["Resources"],
    tags: ["michigan", "mental health resources", "local support", "crisis services"],
    viewCount: 1432,
    likeCount: 103,
    commentCount: 18,
    isFeatured: true
  }
];

// Extract unique categories and tags
const categories = Array.from(new Set(blogPosts.map(post => post.categories).flat()));
const tags = Array.from(new Set(blogPosts.map(post => post.tags).flat()));

export default function BlogPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [filters, setFilters] = useState({
    search: "",
    category: "all",
    tags: [] as string[],
    sortBy: "latest"
  });
  
  // Filter posts based on current filters
  const filteredPosts = blogPosts.filter(post => {
    // Search filter
    if (filters.search && !post.title.toLowerCase().includes(filters.search.toLowerCase()) && 
        !post.excerpt.toLowerCase().includes(filters.search.toLowerCase())) {
      return false;
    }
    
    // Category filter
    if (filters.category !== "all" && !post.categories.includes(filters.category)) {
      return false;
    }
    
    // Tags filter
    if (filters.tags.length > 0 && !filters.tags.some(tag => post.tags.includes(tag))) {
      return false;
    }
    
    return true;
  });
  
  // Sort posts based on current sort option
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (filters.sortBy === "latest") {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    } else if (filters.sortBy === "oldest") {
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    } else if (filters.sortBy === "popular") {
      return b.viewCount - a.viewCount;
    }
    return 0;
  });
  
  // Featured posts
  const featuredPosts = blogPosts.filter(post => post.isFeatured);
  
  // Schema markup data
  const schemaData = {
    "@type": "Blog",
    headline: "A Healthier You Counseling Center Blog",
    description: "Articles on mental health, therapy approaches, and wellness strategies from A Healthier You Counseling Center in Grand Blanc, Michigan.",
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
    },
    blogPosts: blogPosts.map(post => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      author: {
        "@type": "Person",
        name: post.author.name
      },
      url: `https://ahycc.com/blog/${post.slug}`
    }))
  };
  
  return (
    <Layout>
      <SchemaMarkup type="Blog" data={schemaData} />
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px] py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Mental Health Insights</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Evidence-based articles on mental health, therapy approaches, and wellness strategies to support your journey.
          </p>
        </div>
        
        {/* Featured Posts Slider */}
        {featuredPosts.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6">Featured Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredPosts.map(post => (
                <BlogPost key={post.id} post={post} />
              ))}
            </div>
          </div>
        )}
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar with filters */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Filter Articles</CardTitle>
                <CardDescription>
                  Find content that matters to you
                </CardDescription>
              </CardHeader>
              <CardContent>
                <BlogFilter 
                  categories={categories}
                  tags={tags}
                  onFilterChange={setFilters}
                />
              </CardContent>
            </Card>
            
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Subscribe</CardTitle>
                <CardDescription>
                  Get new articles in your inbox
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600">
                  Stay updated with the latest mental health insights and resources.
                </p>
                <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white">
                  Subscribe to Newsletter
                </Button>
              </CardContent>
            </Card>
            
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Popular Topics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {["Depression", "Anxiety", "Self-Care", "Relationships", "Transgender Care"].map((topic) => (
                    <div key={topic} className="flex items-center justify-between">
                      <Link href={`/blog?topic=${topic.toLowerCase()}`} className="text-gray-700 hover:text-amber-600">
                        {topic}
                      </Link>
                      <ArrowRight className="h-4 w-4 text-gray-400" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Main content */}
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="w-full justify-start mb-6 bg-transparent p-0 space-x-2">
                <TabsTrigger 
                  value="all" 
                  className={`rounded-full px-4 py-1.5 h-auto data-[state=active]:bg-amber-100 data-[state=active]:text-amber-900 data-[state=active]:shadow-none ${activeTab === 'all' ? 'bg-amber-100 text-amber-900' : 'bg-gray-100 text-gray-700'}`}
                >
                  All Articles
                </TabsTrigger>
                <TabsTrigger 
                  value="mental-health" 
                  className={`rounded-full px-4 py-1.5 h-auto data-[state=active]:bg-amber-100 data-[state=active]:text-amber-900 data-[state=active]:shadow-none ${activeTab === 'mental-health' ? 'bg-amber-100 text-amber-900' : 'bg-gray-100 text-gray-700'}`}
                >
                  Mental Health
                </TabsTrigger>
                <TabsTrigger 
                  value="self-care" 
                  className={`rounded-full px-4 py-1.5 h-auto data-[state=active]:bg-amber-100 data-[state=active]:text-amber-900 data-[state=active]:shadow-none ${activeTab === 'self-care' ? 'bg-amber-100 text-amber-900' : 'bg-gray-100 text-gray-700'}`}
                >
                  Self-Care
                </TabsTrigger>
                <TabsTrigger 
                  value="relationships" 
                  className={`rounded-full px-4 py-1.5 h-auto data-[state=active]:bg-amber-100 data-[state=active]:text-amber-900 data-[state=active]:shadow-none ${activeTab === 'relationships' ? 'bg-amber-100 text-amber-900' : 'bg-gray-100 text-gray-700'}`}
                >
                  Relationships
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="all" className="mt-0">
                {sortedPosts.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {sortedPosts.map(post => (
                      <BlogPost key={post.id} post={post} />
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="py-8 text-center">
                      <p className="text-gray-500">No articles found matching your filters.</p>
                      <Button 
                        variant="link" 
                        onClick={() => setFilters({
                          search: "",
                          category: "all",
                          tags: [],
                          sortBy: "latest"
                        })}
                      >
                        Clear all filters
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
              
              <TabsContent value="mental-health" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {blogPosts
                    .filter(post => post.categories.includes("Mental Health"))
                    .map(post => (
                      <BlogPost key={post.id} post={post} />
                    ))}
                </div>
              </TabsContent>
              
              <TabsContent value="self-care" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {blogPosts
                    .filter(post => post.categories.includes("Self-Care") || post.tags.includes("self-care"))
                    .map(post => (
                      <BlogPost key={post.id} post={post} />
                    ))}
                </div>
              </TabsContent>
              
              <TabsContent value="relationships" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {blogPosts
                    .filter(post => post.tags.includes("relationships") || post.tags.includes("family support"))
                    .map(post => (
                      <BlogPost key={post.id} post={post} />
                    ))}
                </div>
              </TabsContent>
            </Tabs>
            
            <div className="mt-8 flex justify-center">
              <Button variant="outline">Load More Articles</Button>
            </div>
          </div>
        </div>
        
        <Separator className="my-16" />
        
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Have a Topic You'd Like Us to Cover?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
            We're always looking to provide content that's valuable to our community. Let us know what mental health topics you'd like to learn more about.
          </p>
          <Button className="bg-amber-600 hover:bg-amber-700 text-white">
            Suggest a Topic
          </Button>
        </div>
      </div>
    </Layout>
  );
}
