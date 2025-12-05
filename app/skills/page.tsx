import type { Metadata } from "next"
import SkillCard from "@/components/skill-card"

export const metadata: Metadata = {
  title: "Skills | Prajwal Dhital",
  description: "Backend development skills: Python, Django, DRF, SQL, Docker, AWS, CI/CD, and more.",
}

const skillCategories = [
  {
    category: "Languages & Frameworks",
    skills: [
      { name: "Python", proficiency: 95 },
      { name: "Django", proficiency: 95 },
      { name: "Django REST Framework", proficiency: 90 },
      { name: "PostgreSQL", proficiency: 90 },
    ],
  },
  {
    category: "DevOps & Infrastructure",
    skills: [
      { name: "Docker", proficiency: 90 },
      { name: "AWS (EC2, S3, RDS)", proficiency: 85 },
      { name: "Git/GitHub", proficiency: 90 },
      { name: "CI/CD Pipeline", proficiency: 85 },
    ],
  },
  {
    category: "Backend Expertise",
    skills: [
      { name: "RESTful APIs", proficiency: 95 },
      { name: "Authentication & Security", proficiency: 88 },
      { name: "Performance Tuning", proficiency: 85 },
      { name: "Nginx", proficiency: 80 },
    ],
  },
  {
    category: "Advanced",
    skills: [
      { name: "Redis", proficiency: 80 },
      { name: "Celery", proficiency: 78 },
      { name: "Database Design", proficiency: 92 },
      { name: "System Architecture", proficiency: 88 },
    ],
  },
]

export default function Skills() {
  return (
    <div>
      {/* Hero Section */}
      <section className="py-16 md:py-24 container-custom border-b border-border">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Skills & Expertise</h1>
        <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
          Over the years, I've built deep expertise in backend technologies and system design. Here's what I bring to
          every project.
        </p>
      </section>

      <section className="py-16 md:py-24 container-custom">
        {skillCategories.map((category, idx) => (
          <div key={category.category} className="mb-20">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-1 h-8 bg-accent rounded-full" />
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary">{category.category}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {category.skills.map((skill, skillIdx) => (
                <SkillCard key={skill.name} name={skill.name} proficiency={skill.proficiency} delay={skillIdx} />
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Tech Stack Section */}
      <section className="py-16 md:py-24 bg-card border-t border-border">
        <div className="container-custom">
          <h2 className="text-3xl font-serif font-bold text-primary mb-12 text-center">Complete Tech Stack</h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              "Python",
              "Django",
              "Django REST Framework",
              "PostgreSQL",
              "Docker",
              "AWS",
              "Redis",
              "Celery",
              "Nginx",
              "Git/GitHub",
              "GitHub Actions",
              "RESTful APIs",
              "Authentication",
              "System Design",
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-background border border-border rounded-full text-sm font-medium text-primary hover:border-accent hover:bg-accent/10 transition-all"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
