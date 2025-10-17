import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { blogService, Blog } from "@/lib/supabase";

export default function BlogForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [blog, setBlog] = useState<Blog>({
    title: "",
    excerpt: "",
    content: "",
    image: "",
    tags: [],
    date: new Date().toISOString().split("T")[0],
    author: "Alex Doe",
  });

  useEffect(() => {
    if (id) {
      loadBlog();
    }
  }, [id]);

  const loadBlog = async () => {
    try {
      setLoading(true);
      const data = await blogService.getById(id!);
      if (data) {
        setBlog(data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load blog");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setBlog((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError(null);

      if (id) {
        await blogService.update(id, blog);
      } else {
        await blogService.create(blog);
      }

      navigate("/admin/blogs");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save blog");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12 text-muted-foreground">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="bg-secondary border-b border-border p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link to="/admin" className="text-2xl font-bold text-primary">
            Admin Dashboard
          </Link>
          <Link to="/admin/blogs" className="text-primary hover:text-accent">
            Back to Blogs
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-foreground mb-8">
          {id ? "Edit Blog" : "Create New Blog"}
        </h1>

        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-200 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-foreground font-semibold mb-2">Title</label>
            <input
              type="text"
              name="title"
              value={blog.title}
              onChange={handleChange}
              placeholder="Blog title"
              className="w-full bg-secondary border border-border text-foreground px-4 py-2 rounded-lg focus:outline-none focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="block text-foreground font-semibold mb-2">Excerpt</label>
            <input
              type="text"
              name="excerpt"
              value={blog.excerpt}
              onChange={handleChange}
              placeholder="Brief excerpt"
              className="w-full bg-secondary border border-border text-foreground px-4 py-2 rounded-lg focus:outline-none focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="block text-foreground font-semibold mb-2">Content</label>
            <textarea
              name="content"
              value={blog.content || ""}
              onChange={handleChange}
              placeholder="Full blog content"
              rows={10}
              className="w-full bg-secondary border border-border text-foreground px-4 py-2 rounded-lg focus:outline-none focus:border-primary"
            ></textarea>
          </div>

          <div>
            <label className="block text-foreground font-semibold mb-2">Image URL</label>
            <input
              type="text"
              name="image"
              value={blog.image || ""}
              onChange={handleChange}
              placeholder="Image URL"
              className="w-full bg-secondary border border-border text-foreground px-4 py-2 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-foreground font-semibold mb-2">Tags (comma separated)</label>
            <input
              type="text"
              name="tags"
              value={blog.tags?.join(", ") || ""}
              onChange={(e) =>
                setBlog((prev) => ({
                  ...prev,
                  tags: e.target.value.split(",").map((tag) => tag.trim()),
                }))
              }
              placeholder="tag1, tag2, tag3"
              className="w-full bg-secondary border border-border text-foreground px-4 py-2 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-foreground font-semibold mb-2">Author</label>
            <input
              type="text"
              name="author"
              value={blog.author}
              onChange={handleChange}
              placeholder="Author name"
              className="w-full bg-secondary border border-border text-foreground px-4 py-2 rounded-lg focus:outline-none focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="block text-foreground font-semibold mb-2">Date</label>
            <input
              type="date"
              name="date"
              value={blog.date}
              onChange={handleChange}
              className="w-full bg-secondary border border-border text-foreground px-4 py-2 rounded-lg focus:outline-none focus:border-primary"
              required
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={saving}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {saving ? "Saving..." : id ? "Update Blog" : "Create Blog"}
            </button>
            <Link
              to="/admin/blogs"
              className="bg-secondary text-foreground border border-border px-6 py-2 rounded-lg font-semibold hover:border-primary transition-colors"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
