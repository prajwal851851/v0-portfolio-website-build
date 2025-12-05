import type { Metadata } from "next"
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react"
import ContactForm from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Contact | Prajwal Dhital",
  description: "Get in touch with me for backend development projects and opportunities.",
}

export default function Contact() {
  return (
    <div className="page-enter">
      <section className="py-20 md:py-32 container-custom border-b border-neutral-200 dark:border-neutral-800 bg-gradient-to-b from-white via-white to-neutral-50 dark:from-neutral-950 dark:via-neutral-950 dark:to-neutral-900 transition-colors">
        <div className="max-w-3xl">
          <div className="inline-block mb-4 px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-semibold">
            Let's Work Together
          </div>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-neutral-900 dark:text-white mb-6 leading-tight">
            Get in Touch
          </h1>
          <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-2xl leading-relaxed">
            Have a backend project in mind or want to collaborate? I'd love to hear from you. Reach out through the form
            below or connect via social media.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 md:py-28 container-custom bg-white dark:bg-neutral-950 transition-colors">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {/* Contact Form */}
          <div className="md:col-span-2 animate-fade-in">
            <div className="bg-neutral-50 dark:bg-neutral-900 p-8 md:p-10 rounded-2xl border border-neutral-200 dark:border-neutral-800">
              <h2 className="text-2xl font-serif font-bold text-neutral-900 dark:text-white mb-8">Send me a message</h2>
              <ContactForm />
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            {/* Email */}
            <div className="group p-6 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-accent dark:hover:border-accent hover:bg-accent/5 dark:hover:bg-accent/5 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                  <Mail size={24} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">Email</h3>
                  <a
                    href="mailto:prajwaldhital851@gmail.com"
                    className="text-neutral-600 dark:text-neutral-400 hover:text-accent transition-colors break-all"
                  >
                    prajwaldhital851@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="group p-6 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-accent dark:hover:border-accent hover:bg-accent/5 dark:hover:bg-accent/5 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                  <Phone size={24} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">Phone</h3>
                  <a
                    href="tel:+977-9843361311"
                    className="text-neutral-600 dark:text-neutral-400 hover:text-accent transition-colors"
                  >
                    +977-9843361311
                  </a>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="group p-6 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-accent dark:hover:border-accent hover:bg-accent/5 dark:hover:bg-accent/5 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                  <MapPin size={24} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">Location</h3>
                  <p className="text-neutral-600 dark:text-neutral-400">Kathmandu, Nepal</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="p-6 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
              <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">Connect On</h3>
              <div className="flex gap-3">
                <a
                  href="https://github.com/prajwal851851"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:text-accent hover:border-accent dark:hover:border-accent transition-all"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/prajwal-dhital-3b1367271/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:text-accent hover:border-accent dark:hover:border-accent transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Response Time */}
      <section className="py-12 bg-neutral-50 dark:bg-neutral-900 transition-colors">
        <div className="container-custom">
          <p className="text-center text-neutral-600 dark:text-neutral-400 text-sm">
            I typically respond to messages within 24-48 hours. Looking forward to hearing from you!
          </p>
        </div>
      </section>
    </div>
  )
}
