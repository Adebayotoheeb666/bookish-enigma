import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Trash2, Edit2, Plus } from "lucide-react";
import { projectService, Project } from "@/lib/supabase";

export default function AdminProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const data = await projectService.getAll();
      setProjects(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string | undefined) => {
    if (!id) return;
    if (!confirm("Are you sure you want to delete this project?")) return;

    try {
      await projectService.delete(id);
      setProjects(projects.filter((project) => project.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete project");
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
          <h1 className="text-4xl font-bold text-foreground">Manage Projects</h1>
          <Link
            to="/admin/projects/new"
            className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <Plus size={20} />
            New Project
          </Link>
        </div>

        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-200 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center text-muted-foreground">Loading projects...</div>
        ) : projects.length === 0 ? (
          <div className="text-center text-muted-foreground py-12">
            <p>No projects yet. Create your first one!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-secondary border border-border p-6 rounded-lg flex items-center justify-between hover:shadow-lg transition-shadow"
              >
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                  <p className="text-muted-foreground text-sm">{project.description}</p>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {project.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="bg-primary/20 text-primary px-2 py-1 rounded text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-muted-foreground text-xs mt-2">
                    {project.type} • {project.date}
                  </p>
                </div>
                <div className="flex gap-2 ml-4">
                  <Link
                    to={`/admin/projects/${project.id}`}
                    className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors"
                  >
                    <Edit2 size={18} />
                  </Link>
                  <button
                    onClick={() => handleDelete(project.id)}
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
