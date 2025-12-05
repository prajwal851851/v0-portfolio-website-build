import Link from "next/link"
import { ArrowRight, Github, Database, Code } from "lucide-react"
import Hero from "@/components/hero"

export default function Home() {
  return (
    <>
      <Hero />

      {/* Featured Project Section */}
      <section className="py-24 md:py-32 container-custom" aria-labelledby="featured-project">
        <div className="mb-16">
          <span className="text-accent text-sm font-semibold">Featured Work</span>
          <h2 id="featured-project" className="text-4xl md:text-5xl font-bold text-primary mt-2 mb-4">
            QR Menu Web App
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            A complete digital solution for restaurants, cafes, and food courts with real-time menu management,
            table-based QR ordering, integrated payments, and comprehensive admin dashboards.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative bg-card border border-border rounded-xl overflow-hidden h-64 md:h-80 flex items-center justify-center hover:border-accent/50 transition-all duration-300">
              <div className="text-center">
                <Code size={48} className="text-accent mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">Project Preview</p>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-8 space-y-6">
              <div className="space-y-2">
                <h3 className="font-semibold text-primary flex items-center gap-2">
                  <Database size={20} className="text-accent" />
                  Key Features
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground ml-8">
                  <li className="flex gap-2">
                    <span className="text-accent flex-shrink-0 mt-1">→</span>
                    <span>QR code menu + table-based ordering</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent flex-shrink-0 mt-1">→</span>
                    <span>Multiple payment options (Cash, eSewa)</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent flex-shrink-0 mt-1">→</span>
                    <span>Admin panel with orders & permissions</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent flex-shrink-0 mt-1">→</span>
                    <span>Inventory management with alerts</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent flex-shrink-0 mt-1">→</span>
                    <span>Real-time analytics & sales reports</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex gap-4">
              <a
                href="https://lnkd.in/gmJG4wWD"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-primary rounded-lg font-semibold hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-accent/20"
              >
                Live Demo
                <ArrowRight size={18} />
              </a>
              <a
                href="https://github.com/prajwal851851"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-accent/30 text-primary rounded-lg font-semibold hover:bg-accent/5 transition-all duration-200"
              >
                View Code
                <Github size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-card/50 border-y border-border transition-theme">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Let's work together</h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Have a project in mind or want to discuss backend solutions? I'm always open to interesting opportunities.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-primary rounded-lg font-semibold hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-accent/20"
          >
            Get in touch
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </>
  )
}
