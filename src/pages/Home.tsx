import { Link } from 'react-router'
import {
  ArrowDownRight,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'
import heroIllustration from '../assets/hero-illustration.png'

export default function Home() {
  return (
    <section className="container relative flex min-h-[calc(100svh-100px)] items-center overflow-hidden py-10 md:py-16">
      <div className="grid w-full items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4">

        {/* Hero content */}
        <div className="relative z-10 fade-up">
          <div className="mono-font mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[10px] text-[var(--primary)] shadow-sm sm:text-xs">
            <Sparkles size={15} />
            HELLO WORLD! I'M ANUSHKA
          </div>

          <h1 className="display-font whitespace-nowrap text-[clamp(3rem,12vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">
            Anushka<span className="text-gradient">.</span>
          </h1>

          <h2 className="display-font mt-5 max-w-xl text-2xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Full-Stack<br className="hidden sm:block" /> Developer<span className="text-[var(--primary)]">.</span>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
            I build ideas into interactive digital experiences,
            blending beautiful interfaces with intelligent systems.
            Exploring the possibilities of{' '}
            <span className="font-semibold text-[var(--primary)]">
              Cloud + AI
            </span>.
          </p>

          <div className="mt-7 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow)] transition hover:-translate-y-1 hover:opacity-90 sm:px-7 sm:py-4 sm:text-base"
            >
              Explore my work <ArrowUpRight size={18} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 text-sm font-semibold transition hover:-translate-y-1 hover:bg-[var(--surface-secondary)] sm:px-7 sm:py-4 sm:text-base"
            >
              Let's connect <ArrowDownRight size={18} />
            </Link>
          </div>

          <div className="mt-7 flex items-center gap-5">
            <a
              href="https://github.com/Anu1606-dev"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="text-sm font-bold text-[var(--muted)] transition hover:text-[var(--primary)]"
            >
              GH
            </a>

            <a
              href="https://linkedin.com/in/anushka-sarkar-07b2502b9"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="text-sm font-bold text-[var(--muted)] transition hover:text-[var(--primary)]"
            >
              in
            </a>

            <span className="h-5 w-px bg-[var(--border)]" />

            <span className="mono-font text-[10px] text-[var(--muted)] sm:text-xs">
              KOLKATA, INDIA ✿
            </span>
          </div>
        </div>

        {/* Pastel 3D illustration */}
        <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[460px] lg:max-w-[570px]">
          <div className="hero-glow absolute inset-[12%] rounded-full bg-[var(--pink)] opacity-40 blur-[85px]" />

          <div className="float-slow relative">
            <img
              src={heroIllustration}
              alt="Pastel 3D illustration of a laptop, headphones and floating developer-themed objects"
              className="relative z-10 mx-auto w-full object-contain drop-shadow-2xl"
              fetchPriority="high"
            />
          </div>

          <div className="float-animation absolute left-0 top-[17%] z-20 hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 px-4 py-3 shadow-[var(--shadow)] backdrop-blur sm:block">
            <span className="mono-font text-xs text-[var(--primary)]">
              {'<code />'}
            </span>
            <p className="mt-1 text-sm font-semibold">Create & build</p>
          </div>

          <div className="float-slow absolute bottom-[12%] right-0 z-20 hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 px-4 py-3 shadow-[var(--shadow)] backdrop-blur sm:block">
            <span className="text-lg">💜 ✨</span>
            <p className="text-sm font-semibold">
              Design. Develop. Innovate.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
