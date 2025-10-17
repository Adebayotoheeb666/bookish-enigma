import Layout from "@/components/Layout";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  type: string;
  date: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "A full-stack solution for online retail.",
    image: "bg-orange-400",
    tags: ["React", "Node.js", "MongoDB"],
    type: "Client Project",
    date: "Completed: June 2023",
  },
  {
    id: 2,
    title: "Mobile Banking App",
    description: "Secure and intuitive mobile banking experience.",
    image: "bg-teal-500",
    tags: ["React Native", "Figma"],
    type: "UI/UX Design",
    date: "Completed: March 2023",
  },
  {
    id: 3,
    title: "Data Analytics API",
    description: "A RESTful API for complex data processing.",
    image: "bg-gray-400",
    tags: ["Python", "AWS"],
    type: "API",
    date: "Completed: Dec 2022",
  },
];

export default function Projects() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 1;
  const totalPages = Math.ceil(projects.length / itemsPerPage);

  const startIdx = (currentPage - 1) * itemsPerPage;
  const currentProjects = projects.slice(startIdx, startIdx + itemsPerPage);

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <button className="text-primary hover:text-accent mb-4 flex items-center gap-2">
            <ChevronLeft size={20} />
            Back
          </button>
          <h1 className="text-4xl font-bold text-foreground">Projects</h1>
          <p className="text-muted-foreground mt-2">
            A collection of my recent projects, from web applications to mobile apps.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 mb-8">
          <div className="bg-secondary p-4 rounded-lg border border-border">
            <label className="text-muted-foreground text-sm block mb-2">Category</label>
            <select className="w-full bg-background border border-border text-foreground px-3 py-2 rounded-lg">
              <option>All Categories</option>
              <option>Web</option>
              <option>Mobile</option>
            </select>
          </div>

          <div className="bg-secondary p-4 rounded-lg border border-border">
            <label className="text-muted-foreground text-sm block mb-2">Technology</label>
            <select className="w-full bg-background border border-border text-foreground px-3 py-2 rounded-lg">
              <option>All Technologies</option>
              <option>React</option>
              <option>Node.js</option>
            </select>
          </div>

          <div className="bg-secondary p-4 rounded-lg border border-border flex items-end">
            <div className="w-full relative">
              <input
                type="text"
                placeholder="Search projects"
                className="w-full bg-background border border-border text-foreground px-3 py-2 rounded-lg"
              />
            </div>
          </div>
        </div>

        {currentProjects.map((project) => (
          <div key={project.id} className="mb-8">
            <div className={`${project.image} h-64 rounded-lg mb-6`}></div>
            <h2 className="text-3xl font-bold text-foreground mb-2">{project.title}</h2>
            <p className="text-muted-foreground mb-4">{project.description}</p>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-3">Key Features</h3>
              <div className="bg-secondary p-6 rounded-lg border border-border mb-4">
                <h4 className="text-foreground font-semibold mb-2">Problem Statement</h4>
                <p className="text-muted-foreground mb-4">
                  Many existing e-commerce platforms are difficult to use, making it hard for users to find products and manage their orders effectively.
                </p>
                <h4 className="text-foreground font-semibold mb-2">Solution</h4>
                <p className="text-muted-foreground">
                  Built a user-friendly e-commerce platform with intuitive navigation, advanced search capabilities, making it easier for customers to browse and purchase products.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-secondary p-6 rounded-lg border border-border">
                  <h4 className="text-foreground font-semibold mb-3">Customizable Dashboard</h4>
                  <p className="text-muted-foreground text-sm">
                    Users can personalize their dashboard with widgets and charts to track relevant metrics.
                  </p>
                </div>
                <div className="bg-secondary p-6 rounded-lg border border-border">
                  <h4 className="text-foreground font-semibold mb-3">Real-time Analytics</h4>
                  <p className="text-muted-foreground text-sm">
                    Real-time insights help users make better business decisions.
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-3">Architecture</h3>
              <div className="bg-secondary p-6 rounded-lg border border-border">
                <p className="text-muted-foreground">
                  The system is built on a microservices architecture and deployed on AWS for scalability and reliability.
                </p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-3">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  { name: "React", bg: "bg-blue-900" },
                  { name: "Node.js", bg: "bg-green-900" },
                  { name: "Python", bg: "bg-yellow-900" },
                  { name: "TensorFlow", bg: "bg-red-900" },
                  { name: "Docker", bg: "bg-blue-800" },
                  { name: "AWS", bg: "bg-orange-900" },
                ].map((tech) => (
                  <span
                    key={tech.name}
                    className={`${tech.bg} text-white px-3 py-1 rounded text-sm`}
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div className="text-sm">
                <p className="text-muted-foreground">{project.type}</p>
                <p className="text-primary">{project.date}</p>
              </div>
              <div className="flex gap-4 items-center">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="p-2 bg-secondary rounded-lg disabled:opacity-50"
                >
                  <ChevronLeft size={20} />
                </button>
                <div className="flex gap-2">
                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`w-8 h-8 rounded ${
                        currentPage === i + 1
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 bg-secondary rounded-lg disabled:opacity-50"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}
