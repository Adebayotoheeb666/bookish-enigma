import { Link } from "react-router-dom";
import { BookOpen, FolderOpen, Mail } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="bg-secondary border-b border-border p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/admin" className="text-2xl font-bold text-primary">
            Admin Dashboard
          </Link>
          <Link to="/" className="text-primary hover:text-accent transition-colors">
            ← Back to Site
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-foreground mb-12">Dashboard</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Blogs Card */}
          <Link
            to="/admin/blogs"
            className="bg-gradient-to-br from-blue-900/50 to-blue-800/50 border border-primary p-8 rounded-lg hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div className="flex items-center gap-4 mb-4">
              <BookOpen size={32} className="text-primary" />
              <h2 className="text-2xl font-bold text-foreground">Blogs</h2>
            </div>
            <p className="text-muted-foreground">
              Create, read, update, and delete blog posts
            </p>
          </Link>

          {/* Projects Card */}
          <Link
            to="/admin/projects"
            className="bg-gradient-to-br from-green-900/50 to-green-800/50 border border-primary p-8 rounded-lg hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div className="flex items-center gap-4 mb-4">
              <FolderOpen size={32} className="text-primary" />
              <h2 className="text-2xl font-bold text-foreground">Projects</h2>
            </div>
            <p className="text-muted-foreground">
              Manage your portfolio projects
            </p>
          </Link>

          {/* Contact Submissions Card */}
          <Link
            to="/admin/contact"
            className="bg-gradient-to-br from-purple-900/50 to-purple-800/50 border border-primary p-8 rounded-lg hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div className="flex items-center gap-4 mb-4">
              <Mail size={32} className="text-primary" />
              <h2 className="text-2xl font-bold text-foreground">Contact</h2>
            </div>
            <p className="text-muted-foreground">
              View messages from your contact form
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
