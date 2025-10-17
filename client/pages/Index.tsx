import Layout from "@/components/Layout";
import ParallaxHero from "@/components/ParallaxHero";

export default function Index() {
  return (
    <Layout>
      <ParallaxHero />

      <div className="max-w-2xl mx-auto px-4 py-16 bg-gradient-to-b from-background via-background to-blue-950/20">
        <section className="mb-12 bg-gradient-to-r from-slate-900/50 to-blue-900/50 p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-foreground mb-6">About Me</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            I believe in writing clean, maintainable code and consistently produce high-quality work that meets all requirements. I actively participate in code reviews and help mentor junior developers on best practices.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            With a passion for learning, I stay updated with the latest technologies and trends in web development. I enjoy solving complex problems and translating them into efficient, user-friendly solutions.
          </p>
        </section>

        <section className="mb-12 bg-gradient-to-r from-emerald-900/30 to-teal-900/30 p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-foreground mb-6">Professional Experience</h2>
          
          <div className="mb-8 pb-8 border-b border-border last:border-b-0">
            <div className="flex gap-4">
              <div className="w-3 h-3 rounded-full bg-primary mt-2 flex-shrink-0"></div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-foreground">Senior Software Engineer</h3>
                <p className="text-primary text-sm">Tech Solutions Inc. | 2021 - Present</p>
                <ul className="text-muted-foreground mt-3 space-y-2 text-sm">
                  <li>• Led the development of a new microservices architecture, improving system scalability by 40%</li>
                  <li>• Mentored junior developers and conducted code reviews to ensure code quality standards</li>
                  <li>• Collaborated with product managers to define feature requirements and timelines</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-8 pb-8 border-b border-border last:border-b-0">
            <div className="flex gap-4">
              <div className="w-3 h-3 rounded-full bg-primary mt-2 flex-shrink-0"></div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-foreground">Software Engineer</h3>
                <p className="text-primary text-sm">Innovation Lab | Jun 2017 - Dec 2019</p>
                <ul className="text-muted-foreground mt-3 space-y-2 text-sm">
                  <li>• Developed and maintained features for a high-traffic e-commerce platform</li>
                  <li>• Improved application performance by optimizing database queries and caching strategies</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-8 pb-8">
            <div className="flex gap-4">
              <div className="w-3 h-3 rounded-full bg-primary mt-2 flex-shrink-0"></div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-foreground">Junior Developer</h3>
                <p className="text-primary text-sm">Digital Innovations | 2015 - 2017</p>
                <ul className="text-muted-foreground mt-3 space-y-2 text-sm">
                  <li>• Assisted in building responsive websites and web applications for HTML, CSS, JavaScript, and various frameworks</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12 bg-gradient-to-r from-purple-900/30 to-indigo-900/30 p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-foreground mb-6">Technical Skills</h2>
          
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-foreground mb-4">Languages</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-muted-foreground">JavaScript / TypeScript</span>
                  <span className="text-muted-foreground">Advanced</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "90%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-muted-foreground">Python</span>
                  <span className="text-muted-foreground">Intermediate</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "75%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-muted-foreground">Java</span>
                  <span className="text-muted-foreground">Intermediate</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "70%" }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-foreground mb-4">Frameworks & Libraries</h3>
            <div className="space-y-3">
              <p className="text-muted-foreground"><span className="text-primary">React</span> | Express</p>
              <p className="text-muted-foreground"><span className="text-primary">Next.js</span> | Angular</p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-foreground mb-4">Tools & Databases</h3>
            <div className="space-y-3">
              <p className="text-muted-foreground"><span className="text-primary">PostgreSQL</span> | MongoDB</p>
              <p className="text-muted-foreground"><span className="text-primary">Git</span> | Docker</p>
            </div>
          </div>
        </section>

        <section className="mb-12 bg-gradient-to-r from-orange-900/30 to-red-900/30 p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-foreground mb-6">Education & Certifications</h2>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-foreground">B.Sc. in Computer Science</h3>
            <p className="text-primary text-sm">University of Technology | 2013 - 2017</p>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-foreground">AWS Certified Developer - Associate</h3>
            <p className="text-primary text-sm">Amazon Web Services, Issued Dec 2022</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground">Advanced TypeScript</h3>
            <p className="text-primary text-sm">Udemy, Completed Jun 2023</p>
          </div>
        </section>

        <section className="mb-12 bg-gradient-to-r from-pink-900/30 to-rose-900/30 p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-foreground mb-6">Values & Philosophy</h2>
          <p className="text-muted-foreground leading-relaxed">
            I believe in writing clean, maintainable, and well-documented code. Quality and attention to detail are paramount. I'm committed to continuous learning and staying current with emerging technologies. Collaboration and clear communication are essential for successful projects.
          </p>
        </section>

        <section className="mb-12 bg-gradient-to-r from-cyan-900/30 to-sky-900/30 p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-foreground mb-6">Interests & Hobbies</h2>
          <div className="flex gap-3 flex-wrap">
            <span className="bg-secondary text-foreground px-4 py-2 rounded-lg text-sm border border-primary">Gaming</span>
            <span className="bg-secondary text-foreground px-4 py-2 rounded-lg text-sm border border-primary">Reading Books</span>
            <span className="bg-secondary text-foreground px-4 py-2 rounded-lg text-sm border border-primary">Photography</span>
            <span className="bg-secondary text-foreground px-4 py-2 rounded-lg text-sm border border-primary">Playing Guitar</span>
          </div>
        </section>

        <section className="py-8 border-t border-border bg-gradient-to-r from-violet-900/30 to-fuchsia-900/30 p-8 rounded-lg">
          <div className="text-center">
            <h3 className="text-xl font-bold text-foreground mb-4">Get in Touch</h3>
            <div className="flex justify-center gap-6">
              <a href="mailto:john@example.com" className="text-primary hover:text-accent transition-colors text-2xl">
                ✉️
              </a>
              <a href="tel:+1234567890" className="text-primary hover:text-accent transition-colors text-2xl">
                ☎️
              </a>
              <a href="#" className="text-primary hover:text-accent transition-colors text-2xl">
                🔗
              </a>
              <a href="#" className="text-primary hover:text-accent transition-colors text-2xl">
                💻
              </a>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
