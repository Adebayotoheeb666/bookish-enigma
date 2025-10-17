import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Trash2, Edit2, Plus } from "lucide-react";
import { blogService, Blog } from "@/lib/supabase";

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadBlogs();
  }, []);

  const loadBlogs = async () => {
    try {
      setLoading(true);
      const data = await blogService.getAll();
      setBlogs(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load blogs");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string | undefined) => {
    if (!id) return;
    if (!confirm("Are you sure you want to delete this blog?")) return;

    try {
      await blogService.delete(id);
      setBlogs(blogs.filter((blog) => blog.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete blog");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="bg-secondary border-b border-border p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/admin" className="text-2xl font-bold text-primary">
            Admin Dashboard
          </Link>
          <div className="flex gap-4">
            <Link to="/admin" className="text-primary hover:text-accent">
              Dashboard
            </Link>
            <Link to="/" className="text-primary hover:text-accent">
              Back to Site
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-foreground">Manage Blogs</h1>
          <Link
            to="/admin/blogs/new"
            className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <Plus size={20} />
            New Blog
          </Link>
        </div>

        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-200 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center text-muted-foreground">Loading blogs...</div>
        ) : blogs.length === 0 ? (
          <div className="text-center text-muted-foreground py-12">
            <p>No blogs yet. Create your first one!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {blogs.map((blog) => (
              <div
                key={blog.id}
                className="bg-secondary border border-border p-6 rounded-lg flex items-center justify-between hover:shadow-lg transition-shadow"
              >
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground">{blog.title}</h3>
                  <p className="text-muted-foreground text-sm">{blog.excerpt}</p>
                  <p className="text-muted-foreground text-xs mt-2">
                    {blog.author} • {blog.date}
                  </p>
                </div>
                <div className="flex gap-2 ml-4">
                  <Link
                    to={`/admin/blogs/${blog.id}`}
                    className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors"
                  >
                    <Edit2 size={18} />
                  </Link>
                  <button
                    onClick={() => handleDelete(blog.id)}
                    className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
