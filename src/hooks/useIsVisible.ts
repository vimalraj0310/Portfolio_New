import { useEffect, useState, type RefObject } from 'react'

/** Tracks whether an element intersects the viewport (used to pause the 3D render loop off-screen). */
export function useIsVisible(ref: RefObject<Element | null>, rootMargin = '0px'): boolean {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    // Several entries for the same element can arrive in one batch (e.g. after a jump scroll);
    // the last one is the current state.
    const observer = new IntersectionObserver((entries) => setVisible(entries[entries.length - 1].isIntersecting), { rootMargin })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, rootMargin])

  return visible
}
