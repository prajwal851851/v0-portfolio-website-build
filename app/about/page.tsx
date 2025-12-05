import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About | Prajwal Dhital",
  description:
    "Learn more about my backend development journey, expertise in Python, Django, and building scalable systems.",
}

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="py-16 md:py-24 container-custom border-b border-neutral-200 dark:border-neutral-700">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary dark:text-neutral-50 mb-6">About Me</h1>
        <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl leading-relaxed">
          I'm a backend developer from Kathmandu, Nepal, specializing in building reliable, scalable systems and APIs
          that power production applications.
        </p>
      </section>

      {/* Background Section */}
      <section className="py-16 md:py-24 container-custom">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-serif font-bold text-primary dark:text-neutral-50 mb-8">My Journey</h2>
          <div className="space-y-6 text-neutral-600 dark:text-neutral-400 leading-relaxed">
            <p>
              I started my development journey with a passion for building systems that work reliably under pressure.
              Over the years, I've developed deep expertise in backend technologies, focusing on creating clean,
              maintainable code and scalable architectures.
            </p>
            <p>
              My approach to backend engineering emphasizes reliability, clean architecture, and comprehensive testing.
              I believe that well-designed systems should be observable, maintainable, and built to scale from day one.
              Every line of code is written with production readiness in mind.
            </p>
            <p>
              Currently based in Kathmandu, I work on diverse projects ranging from restaurant management platforms to
              complex API ecosystems. Each project taught me valuable lessons about database design, performance
              optimization, and the importance of robust error handling.
            </p>
          </div>

          {/* Key Strengths */}
          <div className="mt-12">
            <h3 className="text-2xl font-serif font-bold text-primary dark:text-neutral-50 mb-6">Key Strengths</h3>
            <ul className="space-y-3">
              {[
                "Reliable system design with production-grade code quality",
                "Clean architecture and design patterns",
                "Database optimization and complex query design",
                "Comprehensive observability and monitoring",
                "CI/CD pipeline implementation and DevOps",
                "Scalable API development and RESTful principles",
              ].map((strength) => (
                <li key={strength} className="flex gap-3 items-start">
                  <span className="text-accent font-bold text-lg mt-0.5">✓</span>
                  <span className="text-neutral-600 dark:text-neutral-400">{strength}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
