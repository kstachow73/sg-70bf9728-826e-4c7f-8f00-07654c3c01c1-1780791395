
"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CalendarDays, Clock, Eye, MessageSquare, Share2, ThumbsUp } from "lucide-react";
import Link from "next/link";
import BlogImage from "./BlogImage";
import { formatShortDate } from "@/utils/dateUtils";
import ErrorBoundary from "@/components/ErrorBoundary";

interface BlogPostProps {
  post: {
    id: string;
    title: string;
    excerpt: string;
    content?: string;
    slug: string;
    featuredImage: string;
    author: {
      name: string;
      avatar: string;
      role: string;
    };
    date: string;
    readTime: string;
    categories: string[];
    tags: string[];
    viewCount?: number;
    likeCount?: number;
    commentCount?: number;
    isFeatured?: boolean;
    isDetailed?: boolean;
  };
}

export default function BlogPost({ post }: BlogPostProps) {
  const { 
    title, 
    excerpt, 
    content, 
    slug, 
    featuredImage, 
    author, 
    date, 
    readTime, 
    categories, 
    tags, 
    viewCount, 
    likeCount, 
    commentCount, 
    isFeatured, 
    isDetailed 
  } = post;
  
  // Format date consistently between server and client
  const formattedDate = formatShortDate(date);
  
  if (isDetailed) {
    return (
      <article className="max-w-4xl mx-auto">
        {/* Article header content */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            {categories.map((category) => (
              <Badge key={category} className="bg-amber-100 text-amber-800 hover:bg-amber-200">
                {category}
              </Badge>
            ))}
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h1>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar>
                <AvatarImage src={author.avatar} alt={author.name} />
                <AvatarFallback>{author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{author.name}</p>
                <p className="text-sm text-gray-500">{author.role}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 text-gray-500">
              <div className="flex items-center">
                <CalendarDays className="h-4 w-4 mr-1" />
                <span className="text-sm">{formattedDate}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                <span className="text-sm">{readTime} read</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Featured image */}
        <ErrorBoundary componentName="Featured Image">
          <div className="rounded-xl overflow-hidden mb-8 aspect-video relative">
            <BlogImage
              src={featuredImage}
              alt={title}
              priority
              className="w-full h-full"
            />
          </div>
        </ErrorBoundary>
        
        {/* Article content */}
        <ErrorBoundary componentName="Article Content">
          <div className="prose prose-amber max-w-none mb-8">
            {content ? (
              <div dangerouslySetInnerHTML={{ __html: content }} />
            ) : (
              <p className="text-lg">{excerpt}</p>
            )}
          </div>
        </ErrorBoundary>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-sm">
              #{tag}
            </Badge>
          ))}
        </div>
        
        {/* Article footer */}
        <div className="border-t border-b py-6 flex justify-between items-center">
          <div className="flex space-x-6">
            <Button variant="ghost" size="sm" className="flex items-center space-x-2">
              <ThumbsUp className="h-4 w-4" />
              <span>{likeCount || 0} Likes</span>
            </Button>
            <Button variant="ghost" size="sm" className="flex items-center space-x-2">
              <MessageSquare className="h-4 w-4" />
              <span>{commentCount || 0} Comments</span>
            </Button>
            <Button variant="ghost" size="sm" className="flex items-center space-x-2">
              <Eye className="h-4 w-4" />
              <span>{viewCount || 0} Views</span>
            </Button>
          </div>
          
          <Button variant="ghost" size="sm" className="flex items-center space-x-2">
            <Share2 className="h-4 w-4" />
            <span>Share</span>
          </Button>
        </div>
        
        {/* Author bio */}
        <div className="mt-8 bg-amber-50 p-6 rounded-xl">
          <div className="flex items-center space-x-4 mb-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={author.avatar} alt={author.name} />
              <AvatarFallback>{author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-bold text-lg">About {author.name}</h3>
              <p className="text-gray-600">{author.role}</p>
            </div>
          </div>
          <p className="text-gray-700">
            Kevin B. Stachowiak, MSW, LMSW is a Licensed Master Social Worker specializing in depression, anxiety, and gender-affirming care. With over 10 years of experience, he provides compassionate, evidence-based therapy at A Healthier You Counseling Center in Grand Blanc, Michigan.
          </p>
        </div>
      </article>
    );
  }
  
  return (
    <Card className={`overflow-hidden h-full flex flex-col ${isFeatured ? 'border-amber-300 shadow-md' : ''}`}>
      <ErrorBoundary componentName="Blog Card Image">
        <div className="aspect-video relative">
          <BlogImage
            src={featuredImage}
            alt={title}
            className="w-full h-full"
          />
          {isFeatured && (
            <div className="absolute top-2 left-2">
              <Badge className="bg-amber-500 text-white hover:bg-amber-600">
                Featured
              </Badge>
            </div>
          )}
          <div className="absolute top-2 right-2">
            {categories.map((category) => (
              <Badge key={category} className="bg-white/80 text-gray-800 hover:bg-white ml-2">
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </ErrorBoundary>
      
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={author.avatar} alt={author.name} />
              <AvatarFallback>{author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium">{author.name}</span>
          </div>
          <div className="flex items-center text-gray-500 text-sm">
            <CalendarDays className="h-3 w-3 mr-1" />
            <span>{formattedDate}</span>
          </div>
        </div>
        <CardTitle className="text-xl line-clamp-2">{title}</CardTitle>
        <CardDescription className="line-clamp-2">{excerpt}</CardDescription>
      </CardHeader>
      
      <CardContent className="flex-grow">
        <div className="flex flex-wrap gap-1 mb-4">
          {tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              #{tag}
            </Badge>
          ))}
          {tags.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{tags.length - 3} more
            </Badge>
          )}
        </div>
      </CardContent>
      
      <CardFooter className="flex justify-between border-t pt-4">
        <div className="flex items-center text-sm text-gray-500">
          <Clock className="h-4 w-4 mr-1" />
          <span>{readTime} read</span>
        </div>
        
        <Button asChild variant="ghost" size="sm">
          <Link href={`/blog/${slug}`}>
            Read More
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
