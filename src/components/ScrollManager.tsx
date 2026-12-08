import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'
import { useSmoothScroll } from '@/hooks/smoothScroll'

/** Last known scroll position per history entry (session memory only). */
const savedPositions = new Map<string, number>()

/**
 * Handles scrolling on navigation:
 *  - back/forward restores the previous position (e.g. returning to the projects grid)
 *  - links with a hash ("/#contact") jump to that section
 *  - everything else starts at the top
 */
export function ScrollManager() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const { scrollTo } = useSmoothScroll()
  const currentKey = useRef(location.key)

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
  }, [])

  // Update the key before the browser dispatches scroll events for the new page.
  useLayoutEffect(() => {
    currentKey.current = location.key
  }, [location.key])

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        savedPositions.set(currentKey.current, window.scrollY)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const saved = navigationType === 'POP' ? savedPositions.get(location.key) : undefined
    let inner = 0
    const outer = window.requestAnimationFrame(() => {
      inner = window.requestAnimationFrame(() => {
        if (saved !== undefined) scrollTo(saved, { immediate: true })
        else if (location.hash) scrollTo(location.hash, { immediate: true })
        else scrollTo(0, { immediate: true })
      })
    })
    return () => {
      window.cancelAnimationFrame(outer)
      window.cancelAnimationFrame(inner)
    }
  }, [location.key, location.hash, navigationType, scrollTo])

  return null
}
