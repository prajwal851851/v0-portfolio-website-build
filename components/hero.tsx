"use client"
import Link from "next/link"
import { ArrowRight, Github, Linkedin, Mail, Phone } from "lucide-react"
import { useEffect, useState } from "react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="py-24 md:py-40 container-custom">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="inline-block mb-6 px-4 py-2 rounded-full bg-accent/10 border border-accent/30">
            <span className="text-accent text-sm font-semibold">Backend Developer</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary mb-6 leading-tight">Prajwal Dhital</h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
            Crafting scalable backend systems and APIs with Python, Django, and cloud technologies. I build reliable
            infrastructure that powers modern applications.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-12">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-primary rounded-lg font-semibold hover:opacity-90 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl hover:shadow-accent/20"
            >
              View Projects
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-accent/30 text-primary rounded-lg font-semibold hover:bg-accent/10 active:scale-95 transition-all duration-200"
            >
              Get In Touch
            </Link>
          </div>

          {/* Contact Info */}
          <div className="flex flex-wrap gap-6 mb-8 text-sm text-muted-foreground">
            <a href="mailto:prajwaldhital851@gmail.com" className="hover:text-accent transition-colors">
              prajwaldhital851@gmail.com
            </a>
            <a href="tel:+977-9843361311" className="hover:text-accent transition-colors">
              +977-9843361311
            </a>
            <span>Kathmandu, Nepal</span>
          </div>

          {/* Social Links */}
          <div className="flex gap-3">
            {[
              { icon: Github, label: "GitHub", href: "https://github.com/prajwal851851" },
              { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/prajwal-dhital-3b1367271/" },
              { icon: Mail, label: "Email", href: "mailto:prajwaldhital851@gmail.com" },
              { icon: Phone, label: "Phone", href: "tel:+977-9843361311" },
            ].map((social, index) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="p-3 rounded-lg bg-card border border-border text-muted-foreground hover:text-accent hover:border-accent/50 hover:bg-accent/5 active:scale-90 transition-all duration-200"
                style={{
                  transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
                }}
                aria-label={social.label}
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div
          className={`flex justify-center transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
          }`}
        >
          <div className="relative w-80 h-80">
            {/* Gradient background orb */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent via-accent/30 to-primary/20 rounded-3xl blur-3xl opacity-30 animate-pulse"></div>

            {/* Main card */}
            <div className="absolute inset-0 bg-card/80 backdrop-blur-xl border border-border rounded-3xl p-8 flex flex-col items-center justify-center hover:border-accent/50 transition-all duration-300">
              <div className="text-6xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-4">
                PD
              </div>
              <p className="text-sm text-muted-foreground text-center">Backend Developer</p>
              <div className="mt-6 flex gap-2">
                <div className="w-2 h-2 rounded-full bg-accent animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-accent animate-bounce delay-100"></div>
                <div className="w-2 h-2 rounded-full bg-accent animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
