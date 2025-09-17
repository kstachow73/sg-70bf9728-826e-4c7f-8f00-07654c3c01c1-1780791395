import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, User } from "lucide-react";
import { BlogPost } from "@/data/blogPosts"; 

interface BlogPreviewProps {
  posts: BlogPost[];
}

export default function BlogPreview({ posts }: BlogPreviewProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  return (
    <section className="py-16 bg-sage-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-sage-900 mb-4">Latest Insights & Resources</h2>
          <p className="text-sage-600 max-w-2xl mx-auto">
            Explore articles on mental health, therapy approaches, and self-care strategies to support your well-being journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
              <div className="bg-white rounded-lg shadow-md overflow-hidden h-full transition-shadow duration-300 hover:shadow-xl">
                <div className="relative h-56">
                  <Image
                    src={post.featured_image}
                    alt={post.title}
                    layout="fill"
                    objectFit="cover"
                  />
                </div>
                <div className="p-6 flex flex-col">
                  <p className="text-sm text-gray-500 mb-2 uppercase tracking-wider">{post.category}</p>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 h-14 overflow-hidden">{post.title}</h3>
                  <p className="text-gray-600 mb-4 flex-grow">{post.excerpt}</p>
                  <div className="mt-auto flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{formatDate(post.published_at)}</span>
                    <span className="mx-2">|</span>
                    <User className="w-4 h-4 mr-2" />
                    <span>{post.author.name}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild variant="outline" size="lg">
            <Link href="/blog">
              View All Articles
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}