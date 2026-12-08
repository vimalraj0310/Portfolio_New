import { useEffect, useState, type RefObject } from 'react'

/**
 * Becomes true (and stays true) once the element comes within `rootMargin`
 * of the viewport. Used to defer loading below-the-fold components.
 */
export function useNearViewport(ref: RefObject<Element | null>, rootMargin = '600px'): boolean {
  const [near, setNear] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || near) return
    const observer = new IntersectionObserver(
      (entries) => {
        // Entries can be batched (e.g. "not intersecting" then "intersecting" after a jump to /#contact).
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true)
          observer.disconnect()
        }
      },
      { rootMargin },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, rootMargin, near])

  return near
}
