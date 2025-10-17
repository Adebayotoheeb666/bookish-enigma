import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { projectService, Project } from "@/lib/supabase";

export default function ProjectForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [project, setProject] = useState<Project>({
    title: "",
    description: "",
    image: "",
    tags: [],
    type: "Client Project",
    date: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    if (id) {
      loadProject();
    }
  }, [id]);

  const loadProject = async () => {
    try {
      setLoading(true);
      const data = await projectService.getById(id!);
      if (data) {
        setProject(data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load project");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setProject((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError(null);

      if (id) {
        await projectService.update(id, project);
      } else {
        await projectService.create(project);
      }

      navigate("/admin/projects");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save project");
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
          <Link to="/admin/projects" className="text-primary hover:text-accent">
            Back to Projects
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-foreground mb-8">
          {id ? "Edit Project" : "Create New Project"}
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
              value={project.title}
              onChange={handleChange}
              placeholder="Project title"
              className="w-full bg-secondary border border-border text-foreground px-4 py-2 rounded-lg focus:outline-none focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="block text-foreground font-semibold mb-2">Description</label>
            <textarea
              name="description"
              value={project.description}
              onChange={handleChange}
              placeholder="Project description"
              rows={6}
              className="w-full bg-secondary border border-border text-foreground px-4 py-2 rounded-lg focus:outline-none focus:border-primary"
              required
            ></textarea>
          </div>

          <div>
            <label className="block text-foreground font-semibold mb-2">Image URL</label>
            <input
              type="text"
              name="image"
              value={project.image || ""}
              onChange={handleChange}
              placeholder="Image URL"
              className="w-full bg-secondary border border-border text-foreground px-4 py-2 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-foreground font-semibold mb-2">Tags (comma separated)</label>
            <input
              type="text"
              value={project.tags?.join(", ") || ""}
              onChange={(e) =>
                setProject((prev) => ({
                  ...prev,
                  tags: e.target.value.split(",").map((tag) => tag.trim()),
                }))
              }
              placeholder="tag1, tag2, tag3"
              className="w-full bg-secondary border border-border text-foreground px-4 py-2 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-foreground font-semibold mb-2">Type</label>
            <select
              name="type"
              value={project.type}
              onChange={handleChange}
              className="w-full bg-secondary border border-border text-foreground px-4 py-2 rounded-lg focus:outline-none focus:border-primary"
              required
            >
              <option>Client Project</option>
              <option>Personal Project</option>
              <option>Open Source</option>
              <option>UI/UX Design</option>
              <option>API</option>
            </select>
          </div>

          <div>
            <label className="block text-foreground font-semibold mb-2">Date</label>
            <input
              type="date"
              name="date"
              value={project.date}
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
              {saving ? "Saving..." : id ? "Update Project" : "Create Project"}
            </button>
            <Link
              to="/admin/projects"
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
