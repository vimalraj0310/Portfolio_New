import Lenis from 'lenis'
import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { gsap, ScrollTrigger } from '@/animations/gsap'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { nativeScrollApi, SmoothScrollContext, type SmoothScrollApi } from '@/hooks/smoothScroll'
import { onAppReady } from '@/utils/appReady'

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in
 * sync. Disabled entirely for visitors who prefer reduced motion. Touch
 * devices keep native scrolling (Lenis default).
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reducedMotion = usePrefersReducedMotion()
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (reducedMotion) return
    const lenis = new Lenis({ autoRaf: false, lerp: 0.1, smoothWheel: true })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion])

  // Fonts and the loader can shift layout; recalculate trigger positions once ready.
  useEffect(() => onAppReady(() => ScrollTrigger.refresh()), [])

  const api = useMemo<SmoothScrollApi>(
    () => ({
      scrollTo(target, options) {
        const lenis = lenisRef.current
        if (!lenis) {
          nativeScrollApi.scrollTo(target, options)
          return
        }
        // Lenis caches the scroll limit (refreshed by a debounced ResizeObserver). After a route
        // change the cached limit still belongs to the previous page and would clamp the target.
        lenis.resize()
        lenis.scrollTo(target, { immediate: options?.immediate ?? false, duration: 1.15, force: true })
      },
      setLocked(locked) {
        const lenis = lenisRef.current
        if (lenis) {
          if (locked) lenis.stop()
          else lenis.start()
        }
        nativeScrollApi.setLocked(locked)
      },
    }),
    [],
  )

  return <SmoothScrollContext.Provider value={api}>{children}</SmoothScrollContext.Provider>
}
