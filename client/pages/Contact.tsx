import Layout from "@/components/Layout";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from "lucide-react";
import { useState } from "react";
import { contactService } from "@/lib/supabase";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);

      await contactService.create({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });

      setSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });

      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <button className="text-primary hover:text-accent mb-4 flex items-center gap-2">
          ← Back
        </button>

        <h1 className="text-4xl font-bold text-foreground mb-2">Contact Me</h1>
        <p className="text-muted-foreground mb-8">Let's build something amazing together.</p>

        <form onSubmit={handleSubmit} className="mb-12">
          {success && (
            <div className="bg-green-900/50 border border-green-700 text-green-200 p-4 rounded-lg mb-6">
              Message sent successfully! We'll get back to you soon.
            </div>
          )}

          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-200 p-4 rounded-lg mb-6">
              {error}
            </div>
          )}

          <div className="mb-6">
            <label className="block text-foreground font-semibold mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full bg-secondary border border-border text-foreground px-4 py-3 rounded-lg focus:outline-none focus:border-primary"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-foreground font-semibold mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full bg-secondary border border-border text-foreground px-4 py-3 rounded-lg focus:outline-none focus:border-primary"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-foreground font-semibold mb-2">Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Enter the subject"
              className="w-full bg-secondary border border-border text-foreground px-4 py-3 rounded-lg focus:outline-none focus:border-primary"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-foreground font-semibold mb-2">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your message here..."
              rows={6}
              className="w-full bg-secondary border border-border text-foreground px-4 py-3 rounded-lg focus:outline-none focus:border-primary"
              required
            ></textarea>
          </div>

          <div className="mb-6 flex items-center gap-3">
            <input
              type="checkbox"
              id="robot"
              className="w-4 h-4"
              required
            />
            <label htmlFor="robot" className="text-muted-foreground text-sm">
              I am not a robot
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-secondary border border-border p-6 rounded-lg">
            <h3 className="text-xl font-bold text-foreground mb-4">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail size={20} className="text-primary" />
                <a href="mailto:hello@example.com" className="text-muted-foreground hover:text-primary">
                  hello@example.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={20} className="text-primary" />
                <a href="tel:+1234567890" className="text-muted-foreground hover:text-primary">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={20} className="text-primary" />
                <span className="text-muted-foreground">San Francisco, CA</span>
              </div>
            </div>
          </div>

          <div className="bg-secondary border border-border p-6 rounded-lg">
            <h3 className="text-xl font-bold text-foreground mb-4">Follow Me</h3>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-background rounded flex items-center justify-center text-primary hover:text-accent transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-background rounded flex items-center justify-center text-primary hover:text-accent transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-background rounded flex items-center justify-center text-primary hover:text-accent transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="bg-secondary border border-border p-6 rounded-lg">
          <h3 className="text-xl font-bold text-foreground mb-6">Frequently Asked Questions</h3>
          <div className="space-y-4">
            <details className="bg-background p-4 rounded-lg cursor-pointer">
              <summary className="text-foreground font-semibold">What services do you offer?</summary>
              <p className="text-muted-foreground mt-3">I offer web development, mobile app development, and UI/UX design services.</p>
            </details>
            <details className="bg-background p-4 rounded-lg cursor-pointer">
              <summary className="text-foreground font-semibold">What is your development process?</summary>
              <p className="text-muted-foreground mt-3">I follow agile methodology, with regular communication and iterative development cycles.</p>
            </details>
            <details className="bg-background p-4 rounded-lg cursor-pointer">
              <summary className="text-foreground font-semibold">How long does a project typically take?</summary>
              <p className="text-muted-foreground mt-3">Project duration varies based on scope and complexity. I provide detailed timelines after initial consultation.</p>
            </details>
          </div>
        </div>
      </div>
    </Layout>
  );
}
