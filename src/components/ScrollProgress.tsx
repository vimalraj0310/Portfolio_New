import { m, useScroll, useSpring } from 'motion/react'

/** Thin reading-progress bar along the top edge. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 })

  return (
    <m.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[55] h-0.5 origin-left bg-linear-to-r from-primary via-primary-soft to-secondary"
      style={{ scaleX }}
    />
  )
}
