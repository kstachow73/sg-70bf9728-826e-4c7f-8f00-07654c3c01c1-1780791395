
import { useRouter } from "next/router";
import Layout from "@/components/layout/Layout";
import BlogPost from "@/components/blog/BlogPost";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Share2, BookmarkPlus, Calendar, Tag } from "lucide-react";
import Link from "next/link";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { ArticleData } from "@/types/schema";
import BlogCategoryLinks from "@/components/blog/BlogCategoryLinks";
import BlogImage from "@/components/blog/BlogImage";
import Head from "next/head";

// Sample blog post data for demonstration
const blogPosts = [
  {
    id: "1",
    title: "Understanding and Managing Seasonal Depression in Michigan",
    excerpt: "Learn about the unique challenges of seasonal affective disorder (SAD) in Michigan and effective strategies for managing symptoms.",
    content: `
      Seasonal Affective Disorder (SAD) affects many Michigan residents during the long winter months. This comprehensive guide explores evidence-based strategies for managing symptoms and maintaining mental wellness throughout the season.

      Understanding SAD in Michigan:
      - Reduced sunlight exposure during winter months
      - Impact on circadian rhythms and mood regulation
      - Common symptoms and their manifestations
      
      Evidence-Based Management Strategies:
      - Light therapy and its benefits
      - Maintaining regular sleep schedules
      - Exercise and outdoor activities
      - Dietary considerations
      - Social connection and support systems
      
      When to Seek Professional Help:
      - Recognizing when symptoms become severe
      - Available treatment options
      - Finding the right mental health provider
    `,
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
    tags: ["depression", "michigan", "seasonal", "mental-health", "SAD", "winter-blues"],
    viewCount: 245,
    likeCount: 18,
    commentCount: 5
  }
];

export default function BlogPostPage() {
  const router = useRouter();
  const { slug } = router.query;
  
  const post = blogPosts.find(p => p.slug === slug);
  
  if (!post) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto">
            <p className="text-center text-gray-500">Article not found</p>
            <div className="text-center mt-4">
              <Button asChild variant="outline">
                <Link href="/blog">
                  Return to Blog
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }
  
  const schemaData: ArticleData = {
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.featuredImage,
    datePublished: post.date,
    url: `https://ahycc.com/blog/${post.slug}`,
    author: {
      "@type": "Person",
      name: "Kevin B. Stachowiak",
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
      <Head>
        <title>{post.title} | A Healthier You Counseling Center</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={`${post.title} | A Healthier You Counseling Center`} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://ahycc.com/blog/${post.slug}`} />
        <meta property="og:image" content={post.featuredImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.excerpt} />
        <meta name="twitter:image" content={post.featuredImage} />
        <meta name="keywords" content={post.tags.join(", ")} />
      </Head>
      
      <SchemaMarkup type="Article" data={schemaData} />
      
      <article className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Button 
              asChild 
              variant="ghost" 
              className="mb-8"
            >
              <Link href="/blog" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to All Articles
              </Link>
            </Button>
            
            <BlogPost post={{ ...post, isDetailed: true }} />
            
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {blogPosts
                  .filter(p => p.id !== post.id && p.categories.some(c => post.categories.includes(c)))
                  .slice(0, 2)
                  .map(relatedPost => (
                    <BlogPost key={relatedPost.id} post={relatedPost} />
                  ))}
              </div>
            </div>
          </div>
        </div>
      </article>
    </Layout>
  );
}
