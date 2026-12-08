import { Briefcase, CalendarDays, Database, FileSpreadsheet, LayoutDashboard, Layers, MapPin, RadioTower, RefreshCw, Rocket, Server, ShieldCheck, Users } from 'lucide-react'
import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/animations/gsap'
import { Chip } from '@/components/ui/Chip'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { experience, type ExperienceHighlight } from '@/data/experience'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { formatDurationShort, formatMonthYear, roleDuration } from '@/utils/experience'

const ICONS: Record<ExperienceHighlight['icon'], typeof Layers> = {
  layers: Layers,
  server: Server,
  shield: ShieldCheck,
  database: Database,
  refresh: RefreshCw,
  radio: RadioTower,
  layout: LayoutDashboard,
  file: FileSpreadsheet,
  rocket: Rocket,
  users: Users,
}

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  useGSAP(
    () => {
      if (reducedMotion) return
      const items = gsap.utils.toArray<HTMLElement>('[data-highlight]')
      gsap.set(items, { autoAlpha: 0, y: 30 })
      ScrollTrigger.batch(items, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' }),
      })
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  )

  return (
    <section ref={sectionRef} id="experience" aria-labelledby="experience-title" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          index="03"
          kicker="Professional experience"
          id="experience-title"
          title={
            <>
              Building enterprise software at <span className="text-gradient">RSPM Infotech</span>.
            </>
          }
        />

        {experience.map((role) => {
          const duration = roleDuration(role.start, role.end)
          return (
            <div key={role.company} className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <Reveal className="lg:sticky lg:top-28">
                  <article className="card-surface relative overflow-hidden rounded-3xl p-7 sm:p-8">
                    <div aria-hidden="true" className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.25),transparent_65%)]" />
                    <div className="relative">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl border border-primary/40 bg-primary/10 text-primary-soft">
                        <Briefcase size={22} aria-hidden="true" />
                      </span>
                      <h3 className="mt-6 text-2xl font-semibold text-fg">{role.role}</h3>
                      <p className="mt-1 text-lg text-primary-soft">{role.company}</p>
                      <ul className="mt-5 space-y-2 text-sm text-muted">
                        <li className="flex items-center gap-2.5">
                          <CalendarDays size={15} aria-hidden="true" className="text-secondary" />
                          <span>
                            <time dateTime={role.start.slice(0, 7)}>{formatMonthYear(role.start)}</time> —{' '}
                            {role.end ? <time dateTime={role.end.slice(0, 7)}>{formatMonthYear(role.end)}</time> : 'Present'}
                          </span>
                          <span className="rounded-full border border-secondary/30 bg-secondary/[0.08] px-2 py-0.5 font-mono text-[0.68rem] text-secondary-soft">
                            {formatDurationShort(duration)}
                          </span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <MapPin size={15} aria-hidden="true" className="text-secondary" />
                          {role.location}
                        </li>
                      </ul>
                      <p className="mt-6 text-sm leading-relaxed text-muted">{role.summary}</p>
                      <h4 className="mt-7 font-mono text-[0.68rem] uppercase tracking-[0.24em] text-muted">Tech used</h4>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {role.stack.map((tech) => (
                          <li key={tech}>
                            <Chip>{tech}</Chip>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              </div>

              <ol className="grid gap-3 sm:grid-cols-2 lg:col-span-7" aria-label="Key responsibilities">
                {role.highlights.map((highlight) => {
                  const Icon = ICONS[highlight.icon]
                  return (
                    <li
                      key={highlight.area}
                      data-highlight
                      className="card-surface group rounded-2xl p-5 transition-[border-color,background-color] duration-300 hover:border-primary/40 hover:bg-primary/[0.04]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-primary/25 to-secondary/10 text-secondary transition-transform duration-300 group-hover:scale-110">
                          <Icon size={17} aria-hidden="true" />
                        </span>
                        <h4 className="font-medium text-fg">{highlight.area}</h4>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{highlight.text}</p>
                    </li>
                  )
                })}
              </ol>
            </div>
          )
        })}
      </div>
    </section>
  )
}
