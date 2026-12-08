import { m } from 'motion/react'
import type { ReactNode } from 'react'
import { fadeUp, revealViewport, staggerContainer } from '@/animations/variants'
import { cn } from '@/utils/cn'

interface SectionHeadingProps {
  index: string
  kicker: string
  title: ReactNode
  description?: ReactNode
  /** id for the <h2>, referenced by the section's aria-labelledby. */
  id: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({ index, kicker, title, description, id, align = 'left', className }: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <m.header
      className={cn('max-w-3xl', centered && 'mx-auto text-center', className)}
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      <m.p
        variants={fadeUp}
        className={cn('flex items-center gap-3 font-mono text-xs uppercase tracking-[0.28em] text-muted', centered && 'justify-center')}
      >
        <span className="text-secondary">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-linear-to-r from-secondary/70 to-primary/70" />
        {kicker}
      </m.p>
      <m.h2
        id={id}
        variants={fadeUp}
        className="mt-5 text-3xl font-semibold leading-[1.1] tracking-tight text-fg sm:text-4xl md:text-5xl"
      >
        {title}
      </m.h2>
      {description ? (
        <m.p variants={fadeUp} className="mt-5 text-base leading-relaxed text-muted md:text-lg">
          {description}
        </m.p>
      ) : null}
    </m.header>
  )
}
