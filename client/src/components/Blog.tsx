import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { useState } from "react";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
}

export default function Blog() {
  // todo: remove mock functionality
  const [blogPosts] = useState<BlogPost[]>([
    {
      id: "1",
      title: "Effective Study Techniques for First Year MBBS",
      excerpt: "Discover the study methods that have helped me navigate the challenging first year of medical school. From active recall to spaced repetition...",
      category: "Study Tips",
      readTime: "5 min read",
      date: "October 10, 2025",
    },
    {
      id: "2",
      title: "Understanding the Nervous System: A Beginner's Perspective",
      excerpt: "My journey into neurology starts with understanding the basics. Here's what I've learned about the fascinating world of the nervous system...",
      category: "Medical Insights",
      readTime: "7 min read",
      date: "October 5, 2025",
    },
    {
      id: "3",
      title: "Balancing Fitness and Medical Studies",
      excerpt: "How I maintain physical fitness while managing the demanding schedule of medical school. Tips for staying healthy and active...",
      category: "Study Tips",
      readTime: "4 min read",
      date: "September 28, 2025",
    },
  ]);

  const handleReadMore = (id: string) => {
    console.log(`Navigate to blog post: ${id}`);
  };

  return (
    <section id="blog" className="py-20 border-t">
      <div className="container mx-auto max-w-6xl px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center" data-testid="text-blog-title">
          Blog
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Study tips and medical insights from my journey
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {blogPosts.map((post) => (
            <Card
              key={post.id}
              className="p-6 flex flex-col hover-elevate transition-all"
              data-testid={`card-blog-${post.id}`}
            >
              <Badge className="w-fit mb-4" data-testid={`badge-category-${post.id}`}>
                {post.category}
              </Badge>
              
              <h3 className="text-xl font-semibold mb-3 line-clamp-2" data-testid={`text-blog-title-${post.id}`}>
                {post.title}
              </h3>
              
              <p className="text-muted-foreground text-sm mb-4 line-clamp-3 flex-1" data-testid={`text-blog-excerpt-${post.id}`}>
                {post.excerpt}
              </p>
              
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>{post.readTime}</span>
                </div>
              </div>
              
              <Button
                variant="ghost"
                className="w-full justify-between group"
                onClick={() => handleReadMore(post.id)}
                data-testid={`button-read-more-${post.id}`}
              >
                Read More
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            onClick={() => console.log("Navigate to all blog posts")}
            data-testid="button-view-all-posts"
          >
            View All Posts
          </Button>
        </div>
      </div>
    </section>
  );
}
