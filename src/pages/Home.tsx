import { Link } from 'react-router'
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import {
  ArrowDownRight,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'
import heroIllustration from '../assets/hero-illustration.png'
import DeveloperTerminal from '../components/features/DeveloperTerminal'

export default function Home() {
  const heroRef = useRef<HTMLElement>(null)

useLayoutEffect(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const ctx = gsap.context(() => {
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })

    intro
      .fromTo(
        '.hero-content',
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, duration: 0.8 },
      )
      .fromTo(
        '.hero-visual',
        { autoAlpha: 0, scale: 0.92, y: 15 },
        { autoAlpha: 1, scale: 1, y: 0, duration: 0.9 },
        '-=0.5',
      )
  }, heroRef)

  return () => ctx.revert()
}, [])

  return (
    <>
      <section ref={heroRef} className="container relative flex min-h-[calc(100svh-100px)] items-center overflow-hidden py-10 md:py-16">
      <div className="grid w-full items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4">

        {/* Hero content */}
        <div className="relative z-10 hero-content">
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
              className="text-[var(--muted)] transition hover:-translate-y-1 hover:text-[var(--primary)]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.4-1.33-1.77-1.33-1.77-1.09-.75.08-.74.08-.74 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
              </svg>
            </a>

            <a
              href="https://linkedin.com/in/anushka-sarkar-07b2502b9"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="text-[var(--muted)] transition hover:-translate-y-1 hover:text-[var(--primary)]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.47-.9 1.63-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
              </svg>
            </a>

            <span className="h-5 w-px bg-[var(--border)]" />

            <span className="mono-font text-[10px] text-[var(--muted)] sm:text-xs">
              KOLKATA, INDIA ✿
            </span>
          </div>
        </div>

        {/* Pastel 3D illustration */}
        <div className="hero-visual relative mx-auto w-full max-w-[360px] sm:max-w-[460px] lg:max-w-[570px]">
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
      <DeveloperTerminal />
    </>
  )
}
