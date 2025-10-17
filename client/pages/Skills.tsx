import Layout from "@/components/Layout";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function Skills() {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    frontend: true,
    backend: false,
    database: false,
    devops: false,
  });

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Skills & Expertise</h1>

        <div className="bg-secondary border border-border p-8 rounded-lg mb-8">
          <p className="text-foreground leading-relaxed">
            I'm passionate about building scalable, user-friendly applications with a focus on clean code and robust architecture. My philosophy is to leverage modern technologies to solve real-world problems efficiently.
          </p>
        </div>

        <h2 className="text-3xl font-bold text-primary mb-6">Technical Skills Matrix</h2>

        {/* Frontend Section */}
        <div className="mb-4 bg-secondary border border-border rounded-lg">
          <button
            onClick={() => toggleSection("frontend")}
            className="w-full p-6 flex items-center justify-between font-bold text-lg text-foreground hover:bg-background transition-colors"
          >
            <span>Frontend</span>
            {expandedSections.frontend ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
          </button>
          {expandedSections.frontend && (
            <div className="px-6 pb-6 border-t border-border">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-foreground">React.js / Next.js</span>
                  </div>
                  <div className="w-full bg-background rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: "90%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-foreground">Vue.js</span>
                  </div>
                  <div className="w-full bg-background rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: "75%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-foreground">Tailwind CSS</span>
                  </div>
                  <div className="w-full bg-background rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: "85%" }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Backend Section */}
        <div className="mb-4 bg-secondary border border-border rounded-lg">
          <button
            onClick={() => toggleSection("backend")}
            className="w-full p-6 flex items-center justify-between font-bold text-lg text-foreground hover:bg-background transition-colors"
          >
            <span>Backend</span>
            {expandedSections.backend ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
          </button>
        </div>

        {/* Database Section */}
        <div className="mb-4 bg-secondary border border-border rounded-lg">
          <button
            onClick={() => toggleSection("database")}
            className="w-full p-6 flex items-center justify-between font-bold text-lg text-foreground hover:bg-background transition-colors"
          >
            <span>Database</span>
            {expandedSections.database ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
          </button>
        </div>

        {/* DevOps Section */}
        <div className="mb-6 bg-secondary border border-border rounded-lg">
          <button
            onClick={() => toggleSection("devops")}
            className="w-full p-6 flex items-center justify-between font-bold text-lg text-foreground hover:bg-background transition-colors"
          >
            <span>DevOps & Cloud</span>
            {expandedSections.devops ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
          </button>
        </div>

        <h2 className="text-3xl font-bold text-primary mb-6">Tools & Software</h2>
        <div className="bg-secondary border border-border p-6 rounded-lg mb-8">
          <div className="flex flex-wrap gap-3">
            {["VS Code", "Git", "Docker", "Figma", "Jira", "Postman"].map((tool) => (
              <span key={tool} className="bg-background px-4 py-2 rounded-lg text-foreground text-sm border border-border">
                {tool}
              </span>
            ))}
          </div>
        </div>

        <h2 className="text-3xl font-bold text-primary mb-6">Soft Skills</h2>
        <div className="bg-secondary border border-border p-6 rounded-lg mb-8">
          <div className="grid md:grid-cols-2 gap-4">
            <span className="bg-background px-4 py-2 rounded-lg text-foreground text-sm border border-border">Communication</span>
            <span className="bg-background px-4 py-2 rounded-lg text-foreground text-sm border border-border">Team Collaboration</span>
            <span className="bg-background px-4 py-2 rounded-lg text-foreground text-sm border border-border">Problem Solving</span>
            <span className="bg-background px-4 py-2 rounded-lg text-foreground text-sm border border-border">Agile Methodologies</span>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-primary mb-6">Certifications & Courses</h2>
        <div className="space-y-4 mb-8">
          <div className="bg-secondary border border-border p-6 rounded-lg">
            <h3 className="text-lg font-bold text-foreground">AWS Certified Developer - Associate</h3>
            <p className="text-primary text-sm">Amazon Web Services, Issued Dec 2022</p>
          </div>
          <div className="bg-secondary border border-border p-6 rounded-lg">
            <h3 className="text-lg font-bold text-foreground">Advanced TypeScript</h3>
            <p className="text-primary text-sm">Udemy, Completed Jun 2023</p>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-orange-400 mb-6">Currently Learning</h2>
        <ul className="text-muted-foreground space-y-2">
          <li>• <span className="text-primary">Rust</span>: Exploring systems programming and performance.</li>
          <li>• <span className="text-primary">WebAssembly</span>: Integrating high-performance modules into web apps.</li>
        </ul>
      </div>
    </Layout>
  );
}
