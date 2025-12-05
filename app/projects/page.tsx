import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Github, ExternalLink, Zap } from "lucide-react"
import ProjectCard from "@/components/project-card"

export const metadata: Metadata = {
  title: "Projects | Prajwal Dhital",
  description: "Explore my backend development projects including the QR Menu Web App and more.",
}

const projects = [
  {
    id: "qr-menu",
    title: "QR Menu Web App",
    description:
      "A complete digital solution for restaurants, cafes, and food courts with real-time menu management, table-based QR ordering, and comprehensive admin dashboards.",
    shortDescription: "Digital restaurant management with QR ordering and payments",
    image: "/restaurant-qr-ordering-app.jpg",
    tags: ["Python", "Django", "PostgreSQL", "Docker", "AWS", "Redis"],
    demoUrl: "https://lnkd.in/gmJG4wWD",
    repoUrl: "https://github.com/prajwal851851",
    featured: true,
  },
]

export default function Projects() {
  const featuredProject = projects.find((p) => p.featured)
  const otherProjects = projects.filter((p) => !p.featured)

  return (
    <div className="page-enter">
      <section className="py-20 md:py-32 container-custom border-b border-neutral-200 dark:border-neutral-800 bg-gradient-to-b from-white via-white to-neutral-50 dark:from-neutral-950 dark:via-neutral-950 dark:to-neutral-900 transition-colors">
        <div className="max-w-3xl">
          <div className="inline-block mb-4 px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-semibold">
            My Work
          </div>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-neutral-900 dark:text-white mb-6 leading-tight">
            Featured Projects
          </h1>
          <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-2xl leading-relaxed">
            Backend solutions showcasing scalable architecture, real-time systems, and production-grade implementations.
          </p>
        </div>
      </section>

      {/* Featured Project */}
      {featuredProject && (
        <section className="py-20 md:py-28 container-custom border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 transition-colors">
          <div className="mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-semibold">
              <Zap size={16} />
              Featured
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-neutral-900 dark:text-white mb-6 leading-tight">
                {featuredProject.title}
              </h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-300 mb-8 leading-relaxed">
                {featuredProject.description}
              </p>

              <div className="mb-10 p-6 rounded-xl bg-accent/5 dark:bg-accent/10 border border-accent/20">
                <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">Key Achievements</h3>
                <ul className="space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
                  {[
                    "Real-time order management with WebSocket integration",
                    "Multi-tenant architecture supporting multiple restaurants",
                    "Integrated payment processing (Cash, eSewa)",
                    "Role-based access control with comprehensive permissions",
                    "Live analytics and sales reporting dashboards",
                    "Inventory management with low-stock notifications",
                  ].map((feature, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-accent font-bold">→</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-10">
                <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {featuredProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-neutral-100 dark:bg-neutral-900 text-sm text-neutral-700 dark:text-neutral-300 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-accent dark:hover:border-accent transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={featuredProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-accent text-white rounded-lg font-semibold hover:opacity-90 transition-all transform hover:scale-105"
                >
                  Live Demo
                  <ExternalLink size={20} />
                </a>
                <a
                  href={featuredProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-neutral-900 dark:border-white text-neutral-900 dark:text-white rounded-lg font-semibold hover:bg-neutral-900 dark:hover:bg-white hover:text-white dark:hover:text-neutral-900 transition-all"
                >
                  View Code
                  <Github size={20} />
                </a>
              </div>
            </div>

            <div className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <Link href={`/projects/${featuredProject.id}`} className="group">
                <div className="relative h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-accent/20 to-accent/5 dark:from-accent/30 dark:to-accent/10 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center group-hover:border-accent dark:group-hover:border-accent transition-all transform group-hover:scale-105 group-hover:shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="relative text-neutral-600 dark:text-neutral-400 font-semibold group-hover:text-accent transition-colors">
                    Explore Project Details →
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Other Projects */}
      {otherProjects.length > 0 && (
        <section className="py-20 md:py-28 container-custom bg-neutral-50 dark:bg-neutral-900 transition-colors">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-900 dark:text-white mb-16">
            Other Work
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {otherProjects.map((project, i) => (
              <div key={project.id} style={{ animationDelay: `${i * 0.1}s` }} className="animate-fade-in">
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-white dark:bg-neutral-950 transition-colors border-t border-neutral-200 dark:border-neutral-800">
        <div className="container-custom text-center max-w-2xl mx-auto animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-neutral-900 dark:text-white mb-6 leading-tight">
            Ready to work together?
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-300 mb-10">
            Have a project in mind or want to discuss backend development opportunities?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-white rounded-lg font-semibold hover:opacity-90 transition-all transform hover:scale-105"
          >
            Get in touch
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}
