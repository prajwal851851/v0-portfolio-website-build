import Link from "next/link"
import { ArrowLeft, Home } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center container-custom">
      <div className="text-center">
        <h1 className="text-7xl md:text-8xl font-serif font-bold text-primary dark:text-neutral-50 mb-4">404</h1>
        <p className="text-2xl font-semibold text-neutral-600 dark:text-neutral-400 mb-2">Page not found</p>
        <p className="text-neutral-500 dark:text-neutral-500 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            <Home size={20} />
            Back to Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary dark:text-neutral-50 dark:border-neutral-600 rounded-lg font-medium hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
          >
            <ArrowLeft size={20} />
            View Projects
          </Link>
        </div>
      </div>
    </div>
  )
}
