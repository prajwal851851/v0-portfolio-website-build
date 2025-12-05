import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ExternalLink, Github } from "lucide-react"
import { notFound } from "next/navigation"

const projects: Record<string, any> = {
  "qr-menu": {
    id: "qr-menu",
    title: "QR Menu Web App",
    description:
      "A complete digital solution for restaurants, cafes, and food courts with real-time menu management, table-based QR ordering, and comprehensive admin dashboards.",
    demoUrl: "https://lnkd.in/gmJG4wWD",
    repoUrl: "https://github.com/prajwal851851",
    tags: ["Python", "Django", "PostgreSQL", "Docker", "AWS", "Redis", "Celery", "Nginx"],
    problemStatement: `
      Restaurants and food courts struggled with outdated ordering systems, long queues, and manual menu updates. They needed a modern, scalable solution that could handle multiple locations, real-time inventory, and integrated payment processing.
    `,
    solution: `
      Built a comprehensive digital platform that transforms restaurant operations. Customers scan QR codes at tables to view real-time menus and place orders directly from their phones. The admin dashboard provides real-time order tracking, inventory management, sales analytics, and staff role management.
    `,
    features: [
      "Dynamic QR-based menu system with real-time updates",
      "Table-based ordering with live order status",
      "Multi-payment integration (Cash, eSewa)",
      "Real-time inventory tracking with low-stock alerts",
      "Admin dashboard with analytics and reporting",
      "Role-based access control (Admin, Manager, Staff)",
      "Email notifications for orders and system events",
      "Sales analytics and business intelligence",
      "Multi-location support",
      "API-first architecture for scalability",
    ],
    techStack: [
      { name: "Python", category: "Language" },
      { name: "Django", category: "Framework" },
      { name: "Django REST Framework", category: "API" },
      { name: "PostgreSQL", category: "Database" },
      { name: "Redis", category: "Caching" },
      { name: "Celery", category: "Task Queue" },
      { name: "Docker", category: "Containerization" },
      { name: "AWS (EC2, RDS, S3)", category: "Infrastructure" },
      { name: "Nginx", category: "Web Server" },
      { name: "GitHub Actions", category: "CI/CD" },
    ],
    architectureHighlights: [
      "Microservices-ready API structure",
      "Async task processing for notifications and reports",
      "Database optimization with proper indexing",
      "Redis caching for menu and inventory data",
      "Comprehensive error handling and logging",
      "Multi-tenant ready architecture",
    ],
    lessonsLearned: [
      "Real-time systems require careful consideration of database consistency",
      "Proper caching strategy significantly improves user experience",
      "Async task processing is essential for scalability",
      "Comprehensive monitoring helps identify bottlenecks early",
      "Clean API design enables frontend flexibility",
    ],
  },
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const project = projects[params.id]
  if (!project) {
    return {
      title: "Project Not Found",
    }
  }

  return {
    title: `${project.title} | Prajwal Dhital`,
    description: project.description,
  }
}

export default function ProjectDetail({ params }: { params: { id: string } }) {
  const project = projects[params.id]

  if (!project) {
    notFound()
  }

  return (
    <div>
      {/* Header */}
      <section className="py-16 md:py-24 container-custom border-b border-neutral-200 dark:border-neutral-700">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-accent hover:text-primary dark:hover:text-accent transition-colors mb-6"
        >
          <ArrowLeft size={20} />
          Back to Projects
        </Link>

        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary dark:text-neutral-50 mb-6">
          {project.title}
        </h1>
        <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl leading-relaxed mb-8">
          {project.description}
        </p>

        <div className="flex gap-4">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Live Demo
            <ExternalLink size={18} />
          </a>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary dark:text-neutral-50 dark:border-neutral-600 rounded-lg font-medium hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
          >
            GitHub
            <Github size={18} />
          </a>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="py-16 md:py-24 container-custom border-b border-neutral-200 dark:border-neutral-700">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-serif font-bold text-primary dark:text-neutral-50 mb-6">The Problem</h2>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed whitespace-pre-wrap">
              {project.problemStatement.trim()}
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-serif font-bold text-primary dark:text-neutral-50 mb-6">The Solution</h2>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed whitespace-pre-wrap">
              {project.solution.trim()}
            </p>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 md:py-24 container-custom border-b border-neutral-200 dark:border-neutral-700">
        <h2 className="text-3xl font-serif font-bold text-primary dark:text-neutral-50 mb-12">Key Features</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {project.features.map((feature: string) => (
            <div key={feature} className="flex gap-4">
              <div className="text-accent font-bold text-lg mt-0.5">✓</div>
              <div>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">{feature}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 md:py-24 container-custom border-b border-neutral-200 dark:border-neutral-700">
        <h2 className="text-3xl font-serif font-bold text-primary dark:text-neutral-50 mb-12">Technology Stack</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {project.techStack.map((tech: any) => (
            <div
              key={tech.name}
              className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700"
            >
              <p className="text-xs font-semibold text-accent uppercase mb-2">{tech.category}</p>
              <p className="text-lg font-semibold text-primary dark:text-neutral-50">{tech.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture & Lessons */}
      <section className="py-16 md:py-24 container-custom border-b border-neutral-200 dark:border-neutral-700">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-serif font-bold text-primary dark:text-neutral-50 mb-6">
              Architecture Highlights
            </h3>
            <ul className="space-y-4">
              {project.architectureHighlights.map((highlight: string) => (
                <li key={highlight} className="flex gap-3">
                  <span className="text-accent font-bold">→</span>
                  <span className="text-neutral-600 dark:text-neutral-400">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-serif font-bold text-primary dark:text-neutral-50 mb-6">Key Learnings</h3>
            <ul className="space-y-4">
              {project.lessonsLearned.map((lesson: string) => (
                <li key={lesson} className="flex gap-3">
                  <span className="text-accent font-bold">→</span>
                  <span className="text-neutral-600 dark:text-neutral-400">{lesson}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-neutral-50 dark:bg-neutral-900 transition-theme">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary dark:text-neutral-50 mb-6">
            Have a similar project in mind?
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8 max-w-2xl mx-auto">
            Let's discuss how I can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Get in touch
            <ArrowLeft size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}
