import Link from "next/link"
import { Github, Linkedin, Mail, Phone } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 transition-colors">
      <div className="container-custom py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* About */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-4 text-neutral-900 dark:text-white">Prajwal Dhital</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Backend developer building reliable, scalable systems and APIs for production applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-bold text-sm mb-4 text-neutral-900 dark:text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {["Home", "About", "Projects", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className="text-neutral-600 dark:text-neutral-400 hover:text-accent dark:hover:text-accent transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-serif font-bold text-sm mb-4 text-neutral-900 dark:text-white">Connect</h3>
            <div className="flex gap-4">
              <a
                href="https://github.com/prajwal851851"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-600 dark:text-neutral-400 hover:text-accent dark:hover:text-accent transition-colors duration-200"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/prajwal-dhital-3b1367271/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-600 dark:text-neutral-400 hover:text-accent dark:hover:text-accent transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:prajwaldhital851@gmail.com"
                className="text-neutral-600 dark:text-neutral-400 hover:text-accent dark:hover:text-accent transition-colors duration-200"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
              <a
                href="tel:+977-9843361311"
                className="text-neutral-600 dark:text-neutral-400 hover:text-accent dark:hover:text-accent transition-colors duration-200"
                aria-label="Phone"
              >
                <Phone size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
          <p>&copy; {currentYear} Prajwal Dhital. All rights reserved.</p>
          <p>Crafted with care and code.</p>
        </div>
      </div>
    </footer>
  )
}
