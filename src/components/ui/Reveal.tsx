import { m } from 'motion/react'
import type { ReactNode } from 'react'
import { fadeUp, revealViewport } from '@/animations/variants'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'li' | 'article'
}

/** Fades content up the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const Component = as === 'li' ? m.li : as === 'article' ? m.article : m.div
  return (
    <Component
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      transition={{ delay }}
    >
      {children}
    </Component>
  )
}
