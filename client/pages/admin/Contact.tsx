import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { contactService, ContactSubmission } from "@/lib/supabase";

export default function AdminContact() {
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    loadSubmissions();
  }, []);

  const loadSubmissions = async () => {
    try {
      setLoading(true);
      const data = await contactService.getAll();
      setSubmissions(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load submissions");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string | undefined) => {
    if (!id) return;
    if (!confirm("Are you sure you want to delete this submission?")) return;

    try {
      await contactService.delete(id);
      setSubmissions(submissions.filter((submission) => submission.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete submission");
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
        <h1 className="text-4xl font-bold text-foreground mb-8">Contact Form Submissions</h1>

        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-200 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center text-muted-foreground">Loading submissions...</div>
        ) : submissions.length === 0 ? (
          <div className="text-center text-muted-foreground py-12">
            <p>No submissions yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {submissions.map((submission) => (
              <div
                key={submission.id}
                className="bg-secondary border border-border rounded-lg overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedId(expandedId === submission.id ? null : submission.id)
                  }
                  className="w-full flex items-center justify-between p-6 hover:bg-background/50 transition-colors"
                >
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold text-foreground">{submission.name}</h3>
                      <span className="text-muted-foreground text-sm">
                        ({submission.email})
                      </span>
                    </div>
                    <p className="text-primary font-semibold">{submission.subject}</p>
                    <p className="text-muted-foreground text-sm">
                      {new Date(submission.created_at || "").toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {expandedId === submission.id ? (
                      <ChevronUp size={24} className="text-primary" />
                    ) : (
                      <ChevronDown size={24} className="text-muted-foreground" />
                    )}
                  </div>
                </button>

                {expandedId === submission.id && (
                  <div className="border-t border-border px-6 py-4 bg-background/30">
                    <div className="mb-6">
                      <h4 className="text-foreground font-semibold mb-2">Message:</h4>
                      <p className="text-muted-foreground whitespace-pre-wrap">
                        {submission.message}
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      <div>
                        <h4 className="text-foreground font-semibold mb-2">From:</h4>
                        <p className="text-muted-foreground">{submission.name}</p>
                        <p className="text-muted-foreground">{submission.email}</p>
                      </div>
                      <div>
                        <h4 className="text-foreground font-semibold mb-2">Received:</h4>
                        <p className="text-muted-foreground">
                          {new Date(submission.created_at || "").toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDelete(submission.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                    >
                      <Trash2 size={18} />
                      Delete Submission
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
