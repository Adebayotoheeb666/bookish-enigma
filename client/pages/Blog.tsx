import Layout from "@/components/Layout";
import { Search, Heart, MessageCircle } from "lucide-react";
import { useState } from "react";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
  tags: string[];
  likes: number;
  comments: number;
  featured?: boolean;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "The Future of AI in Development",
    excerpt: "A deep dive into how artificial intelligence is reshaping the landscape of software development. From code generation to automated testing...",
    date: "Jul 15, 2024",
    author: "Alex Doe",
    image: "bg-gradient-to-br from-teal-500 to-teal-600",
    tags: ["AI", "Web Development"],
    likes: 234,
    comments: 12,
    featured: true,
  },
  {
    id: 2,
    title: "Building a Scalable API with Node.js",
    excerpt: "A comprehensive guide to creating robust and scalable APIs. In this article, I share best practices, design patterns, and performance tips for building production-ready...",
    date: "Jul 12, 2024",
    author: "Alex Doe",
    image: "bg-teal-500",
    tags: ["Backend", "Node.js"],
    likes: 156,
    comments: 8,
  },
  {
    id: 3,
    title: "Mastering Swift for iOS Development",
    excerpt: "Unlock the power of Swift with our advanced tips and tricks. Learn how to write efficient and powerful iOS applications with less code and more...",
    date: "Jul 10, 2024",
    author: "Alex Doe",
    image: "bg-orange-400",
    tags: ["Mobile Apps", "Swift"],
    likes: 189,
    comments: 15,
  },
  {
    id: 4,
    title: "UI/UX Principles for Developers",
    excerpt: "Design thinking is not just for designers. Learn how to design user experiences that delight. In this article, we'll explore key design...",
    date: "Jul 8, 2024",
    author: "Alex Doe",
    image: "bg-gradient-to-br from-orange-300 to-orange-400",
    tags: ["Design", "UX"],
    likes: 420,
    comments: 23,
  },
];

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = blogPosts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const featuredPost = blogPosts.find((post) => post.featured);

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">My Blog</h1>
        <p className="text-muted-foreground mb-8">
          Insights, tutorials, and thoughts on web development, design, and technology.
        </p>

        {/* Featured Post */}
        {featuredPost && (
          <div className="mb-12">
            <p className="text-primary text-sm font-semibold uppercase mb-3">Featured Post</p>
            <div className="bg-secondary border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className={`${featuredPost.image} h-64 w-full`}></div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-foreground mb-3">{featuredPost.title}</h2>
                <p className="text-muted-foreground mb-4">{featuredPost.excerpt}</p>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-muted-foreground text-sm flex items-center gap-1">
                    <img
                      src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
                      alt="Author"
                      className="w-6 h-6 rounded-full"
                    />
                    {featuredPost.author}
                  </span>
                  <span className="text-muted-foreground text-sm">{featuredPost.date}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {featuredPost.tags.map((tag) => (
                    <span key={tag} className="bg-primary text-primary-foreground px-3 py-1 rounded text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 pt-4 border-t border-border">
                  <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                    <Heart size={16} />
                    <span className="text-sm">{featuredPost.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                    <MessageCircle size={16} />
                    <span className="text-sm">{featuredPost.comments}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-muted-foreground" size={20} />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-secondary border border-border text-foreground px-10 py-3 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-3 mb-8">
          {["All", "Web Development", "Mobile Apps", "Career Advice", "UI/UX", "Productivity", "Node.js"].map((tag) => (
            <button
              key={tag}
              className="bg-secondary border border-border px-4 py-2 rounded-lg text-sm text-foreground hover:border-primary transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid gap-6">
          {filteredPosts.map((post) => (
            <div key={post.id} className="bg-secondary border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className={`${post.image} h-40 w-full`}></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{post.title}</h3>
                <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-muted-foreground text-sm flex items-center gap-1">
                    <img
                      src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
                      alt="Author"
                      className="w-5 h-5 rounded-full"
                    />
                    {post.author}
                  </span>
                  <span className="text-muted-foreground text-sm">{post.date}</span>
                </div>
                <div className="flex gap-4 pt-4 border-t border-border">
                  <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                    <Heart size={16} />
                    <span className="text-sm">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                    <MessageCircle size={16} />
                    <span className="text-sm">{post.comments}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No posts found matching your search.</p>
          </div>
        )}

        {/* Newsletter Section */}
        <div className="mt-12 bg-secondary border border-border p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold text-foreground mb-3">Join The Newsletter</h3>
          <p className="text-muted-foreground mb-6">
            Get the latest articles, tutorials, and career tips delivered to your inbox.
          </p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your email@example.com"
              className="flex-1 bg-background border border-border text-foreground px-4 py-3 rounded-lg focus:outline-none focus:border-primary"
            />
            <button className="bg-orange-400 hover:bg-orange-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
              Subscribe Now
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
