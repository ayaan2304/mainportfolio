import { Link } from '@/components/ui/link'

export function Footer() {
  return (
    <footer
      className="relative flex dt:flex-row flex-col items-center justify-between gap-4 px-safe py-8"
      style={{ zIndex: 'var(--z-content)' }}
    >
      <span className="font-body text-secondary text-xs uppercase tracking-widest opacity-40">
        &copy; {new Date().getFullYear()} Md Mujtaba Ali
      </span>
      <div className="flex gap-8">
        <Link
          href="https://github.com/ayaan2304"
          target="_blank"
          rel="noopener noreferrer"
          className="font-body text-secondary text-xs uppercase tracking-widest opacity-40 transition-opacity hover:opacity-100"
        >
          GitHub
        </Link>
        <Link
          href="https://www.linkedin.com/in/md-mujtaba-ali/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-body text-secondary text-xs uppercase tracking-widest opacity-40 transition-opacity hover:opacity-100"
        >
          LinkedIn
        </Link>
      </div>
    </footer>
  )
}
