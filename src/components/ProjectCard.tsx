import { ArrowUpRight, Lock } from 'lucide-react'
import { m, useMotionTemplate, useMotionValue, useSpring } from 'motion/react'
import { useRef, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { fadeUp } from '@/animations/variants'
import { ProjectVisual } from '@/components/ProjectVisual'
import type { Project } from '@/data/projects'
import { useFinePointer, usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { cn } from '@/utils/cn'

interface ProjectCardProps {
  project: Project
  index: number
  featured?: boolean
}

export function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null)
  const finePointer = useFinePointer()
  const reducedMotion = usePrefersReducedMotion()
  const interactive = finePointer && !reducedMotion
  const maxTilt = featured ? 3 : 6

  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { stiffness: 220, damping: 22 })
  const springY = useSpring(rotateY, { stiffness: 220, damping: 22 })
  const glowX = useMotionValue(50)
  const glowY = useMotionValue(50)
  const glow = useMotionTemplate`radial-gradient(520px circle at ${glowX}% ${glowY}%, rgba(139,92,246,0.16), transparent 55%)`

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!interactive || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    rotateY.set((px - 0.5) * maxTilt)
    rotateX.set((0.5 - py) * maxTilt)
    glowX.set(px * 100)
    glowY.set(py * 100)
  }

  const handlePointerLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  const visibleStack = project.stack.slice(0, featured ? 6 : 4)
  const hiddenCount = project.stack.length - visibleStack.length

  return (
    <m.article
      ref={cardRef}
      variants={fadeUp}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={interactive ? { rotateX: springX, rotateY: springY, transformPerspective: 1100 } : undefined}
      className={cn(
        'card-surface group relative flex h-full flex-col overflow-hidden rounded-3xl transition-[border-color,box-shadow] duration-500 hover:border-primary/40 hover:shadow-[0_30px_80px_-40px_rgba(139,92,246,0.55)]',
        featured && 'lg:flex-row',
      )}
    >
      {interactive ? (
        <m.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: glow }}
        />
      ) : null}

      <div
        className={cn(
          'relative overflow-hidden border-b border-line bg-[#0A0F1C]',
          featured ? 'aspect-[16/10] lg:aspect-auto lg:w-[56%] lg:border-b-0 lg:border-r' : 'aspect-[16/10]',
        )}
      >
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <ProjectVisual variant={project.visual} title={project.title} />
        </div>
        <span className="absolute left-4 top-4 rounded-full border border-line bg-night/70 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-muted backdrop-blur">
          Representative visual
        </span>
      </div>

      <div className={cn('relative flex flex-1 flex-col p-6 sm:p-7', featured && 'lg:p-10')}>
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs text-secondary">
            {String(index + 1).padStart(2, '0')} · {project.category}
          </span>
          {project.confidential ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[0.68rem] text-muted">
              <Lock size={11} aria-hidden="true" />
              Confidential
            </span>
          ) : null}
        </div>

        <h3 className={cn('mt-4 font-semibold tracking-tight text-fg', featured ? 'text-2xl sm:text-3xl' : 'text-xl')}>
          <Link
            to={`/projects/${project.slug}`}
            className="outline-none after:absolute after:inset-0 after:z-20 after:rounded-3xl focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-secondary"
          >
            {project.title}
          </Link>
        </h3>
        <p className={cn('mt-3 leading-relaxed text-muted', featured ? 'text-base' : 'text-sm')}>{project.summary}</p>

        {featured ? (
          <ul className="mt-6 grid gap-2 text-sm text-fg/85 sm:grid-cols-2">
            {project.features.slice(0, 4).map((feature) => (
              <li key={feature.title} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-linear-to-r from-primary to-secondary" />
                {feature.title}
              </li>
            ))}
          </ul>
        ) : null}

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">
          {visibleStack.map((tech) => (
            <li key={tech} className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[0.68rem] text-muted">
              {tech}
            </li>
          ))}
          {hiddenCount > 0 ? (
            <li className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.68rem] text-muted">+{hiddenCount}</li>
          ) : null}
        </ul>

        <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-medium text-primary-soft transition-colors group-hover:text-secondary">
          Read case study
          <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </m.article>
  )
}
