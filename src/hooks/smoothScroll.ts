import { createContext, useContext } from 'react'

export interface ScrollToOptions {
  /** Jump without animation. */
  immediate?: boolean
}

export interface SmoothScrollApi {
  /** Scroll to a CSS selector (e.g. "#about"), an element, or a pixel offset. */
  scrollTo: (target: string | HTMLElement | number, options?: ScrollToOptions) => void
  /** Pause / resume scrolling (e.g. while the mobile menu is open). */
  setLocked: (locked: boolean) => void
}

function resolveTarget(target: string | HTMLElement | number): HTMLElement | number | null {
  if (typeof target === 'number') return target
  if (typeof target === 'string') return document.querySelector<HTMLElement>(target)
  return target
}

/** Native fallback used when Lenis is disabled (reduced motion) or not yet mounted. */
export const nativeScrollApi: SmoothScrollApi = {
  scrollTo(target, options) {
    const resolved = resolveTarget(target)
    if (resolved === null) return
    // 'instant' (not 'auto') so CSS `scroll-behavior: smooth` can't animate an intended jump.
    const behavior: ScrollBehavior = options?.immediate ? 'instant' : 'smooth'
    if (typeof resolved === 'number') window.scrollTo({ top: resolved, behavior })
    else resolved.scrollIntoView({ behavior, block: 'start' })
  },
  setLocked(locked) {
    document.documentElement.style.overflow = locked ? 'hidden' : ''
  },
}

export const SmoothScrollContext = createContext<SmoothScrollApi>(nativeScrollApi)

export function useSmoothScroll(): SmoothScrollApi {
  return useContext(SmoothScrollContext)
}
