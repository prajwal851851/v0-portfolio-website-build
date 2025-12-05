"use client"

import Link from "next/link"
import { Github, ExternalLink } from "lucide-react"
import { useState } from "react"

interface ProjectCardProps {
  project: {
    id: string
    title: string
    shortDescription: string
    tags: string[]
    demoUrl: string
    repoUrl: string
  }
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link href={`/projects/${project.id}`}>
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group h-full p-6 bg-neutral-50 dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700 hover:border-accent dark:hover:border-accent transition-all duration-300 hover:shadow-lg dark:hover:shadow-lg/50 cursor-pointer transform hover:scale-102"
      >
        <h3 className="text-xl font-serif font-bold text-primary dark:text-neutral-50 mb-3 group-hover:text-accent transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4 line-clamp-2">{project.shortDescription}</p>

        <div className="mb-6 flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-neutral-100 dark:bg-neutral-700 text-xs font-medium text-neutral-700 dark:text-neutral-300 rounded"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-700 text-xs font-medium text-neutral-700 dark:text-neutral-300 rounded">
              +{project.tags.length - 3}
            </span>
          )}
        </div>

        <div
          className={`flex gap-3 pt-4 border-t border-neutral-200 dark:border-neutral-700 transition-all duration-300 ${
            isHovered ? "opacity-100" : "opacity-75"
          }`}
        >
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex-1 inline-flex items-center justify-center gap-2 py-2 text-xs font-medium text-accent hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded transition-colors duration-200"
          >
            Demo <ExternalLink size={14} />
          </a>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex-1 inline-flex items-center justify-center gap-2 py-2 text-xs font-medium text-accent hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded transition-colors duration-200"
          >
            GitHub <Github size={14} />
          </a>
        </div>
      </div>
    </Link>
  )
}
