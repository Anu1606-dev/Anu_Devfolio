import { Link } from 'react-router'
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react'

export default function Home() {
  return (
    <section className="container py-20 md:py-32">
      <div className="max-w-5xl">
        <div className="mono-font mb-6 flex items-center gap-2 text-sm text-[var(--primary)]">
          <Sparkles size={17} />
          FULL-STACK DEVELOPER · KOLKATA, INDIA
        </div>

        <h1 className="display-font text-6xl font-extrabold tracking-tight sm:text-8xl md:text-[10rem]">
          ANUSHKA<span className="text-[var(--primary)]">.</span>
        </h1>

        <h2 className="display-font mt-4 text-3xl font-bold md:text-6xl">
          FULL-STACK DEVELOPER
        </h2>

        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
          Building thoughtful digital experiences across frontend,
          backend, Cloud and AI. Exploring ideas, engineering solutions
          and making technology more meaningful.
        </p>

        <div className="mt-9 flex flex-wrap gap-4">
          <Link to="/projects" className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-4 font-semibold text-white transition hover:opacity-85">
            Explore my work <ArrowUpRight size={18} />
          </Link>

          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-7 py-4 font-semibold transition hover:bg-[var(--surface-secondary)]">
            Let's connect <ArrowDownRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}
