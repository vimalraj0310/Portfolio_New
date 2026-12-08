import { ArrowUp } from 'lucide-react'
import { AnimatePresence, m, useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'
import { useSmoothScroll } from '@/hooks/smoothScroll'

export function BackToTop() {
  const { scrollY } = useScroll()
  const [visible, setVisible] = useState(false)
  const { scrollTo } = useSmoothScroll()

  useMotionValueEvent(scrollY, 'change', (value) => {
    const next = value > 900
    setVisible((previous) => (previous === next ? previous : next))
  })

  return (
    <AnimatePresence>
      {visible ? (
        <m.button
          key="back-to-top"
          type="button"
          aria-label="Back to top"
          onClick={() => scrollTo(0)}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="glass fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full text-fg shadow-[0_10px_30px_-10px_rgba(139,92,246,0.6)] transition-colors hover:border-primary/60 hover:text-secondary sm:bottom-8 sm:right-8"
        >
          <ArrowUp size={19} aria-hidden="true" />
        </m.button>
      ) : null}
    </AnimatePresence>
  )
}
