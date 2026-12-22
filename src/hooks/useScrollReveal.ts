
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function useScrollReveal() {
  const containerRef = useRef<HTMLDivElement>(null)


useEffect(() => {
  const container = containerRef.current
  if (!container) return

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((element) => {
      gsap.fromTo(
        element,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        },
      )
    })
  }, container)

  return () => ctx.revert()
}, [])


  return containerRef
}

