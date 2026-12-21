
import { Mail, ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="container border-t border-[var(--border)] py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[var(--muted)]">
          © {new Date().getFullYear()} Anushka Sarkar. Built with care.
        </p>

        <div className="flex items-center gap-5 text-sm font-medium">
          <a
            href="https://github.com/Anu1606-dev"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 hover:text-[var(--primary)]"
          >
            GitHub <ArrowUpRight size={14} />
          </a>

          <a
            href="https://linkedin.com/in/anushka-sarkar-07b2502b9"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 hover:text-[var(--primary)]"
          >
            LinkedIn <ArrowUpRight size={14} />
          </a>

          <a
            href="mailto:sarkaranushka614@gmail.com"
            className="flex items-center gap-1 hover:text-[var(--primary)]"
          >
            <Mail size={16} /> Email
          </a>
        </div>
      </div>
    </footer>
  )
}
