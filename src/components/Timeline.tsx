import { Briefcase, GraduationCap, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { gsap, useGSAP } from '@/animations/gsap'
import type { TimelineItem } from '@/data/experience'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'

const ICONS = { education: GraduationCap, work: Briefcase, learning: Sparkles } as const

/** Vertical timeline whose progress line draws itself as you scroll (GSAP ScrollTrigger). */
export function Timeline({ items }: { items: TimelineItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  useGSAP(
    () => {
      if (reducedMotion) return
      gsap.fromTo(
        '[data-timeline-progress]',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: containerRef.current, start: 'top 75%', end: 'bottom 55%', scrub: 0.6 },
        },
      )
      gsap.utils.toArray<HTMLElement>('[data-timeline-item]').forEach((item) => {
        gsap.from(item, {
          autoAlpha: 0,
          x: 28,
          duration: 0.9,
          scrollTrigger: { trigger: item, start: 'top 88%', once: true },
        })
      })
    },
    { scope: containerRef, dependencies: [reducedMotion] },
  )

  return (
    <div ref={containerRef} className="relative">
      <div aria-hidden="true" className="absolute bottom-3 left-[15px] top-3 w-px bg-line" />
      <div
        aria-hidden="true"
        data-timeline-progress
        className="absolute bottom-3 left-[15px] top-3 w-px origin-top bg-linear-to-b from-primary via-primary-soft to-secondary"
      />
      <ol className="relative space-y-10">
        {items.map((item) => {
          const Icon = ICONS[item.kind]
          return (
            <li key={item.title} data-timeline-item className="relative pl-12">
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 grid h-8 w-8 place-items-center rounded-full border border-primary/50 bg-night text-secondary shadow-[0_0_24px_-6px_rgba(139,92,246,0.7)]"
              >
                <Icon size={15} />
              </span>
              <p className="font-mono text-xs uppercase tracking-wider text-secondary">{item.period}</p>
              <h4 className="mt-2 text-lg font-semibold leading-snug text-fg">{item.title}</h4>
              {item.place ? <p className="mt-0.5 text-sm text-primary-soft">{item.place}</p> : null}
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
