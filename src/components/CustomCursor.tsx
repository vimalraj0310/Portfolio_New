import { useEffect, useRef } from 'react'
import { useFinePointer, usePrefersReducedMotion } from '@/hooks/useMediaQuery'

const INTERACTIVE = 'a, button, [role="button"], select, label, summary, [data-cursor="hover"]'
const TEXT_INPUT = 'input:not([type="checkbox"]):not([type="radio"]), textarea'

/**
 * Desktop-only cursor: a precise dot plus a trailing ring that grows over
 * interactive elements. Never rendered on touch devices or with reduced
 * motion, and updates the DOM directly (no React re-renders).
 */
export function CustomCursor() {
  const finePointer = useFinePointer()
  const reducedMotion = usePrefersReducedMotion()
  const enabled = finePointer && !reducedMotion
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!enabled || !dot || !ring) return

    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    let x = -100
    let y = -100
    let ringX = -100
    let ringY = -100
    let frame = 0
    let visible = false

    const setVisible = (value: boolean) => {
      visible = value
      dot.style.opacity = value ? '1' : '0'
      ring.style.opacity = value ? '1' : '0'
    }

    const animate = () => {
      ringX += (x - ringX) * 0.2
      ringY += (y - ringY) * 0.2
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      if (Math.abs(x - ringX) > 0.1 || Math.abs(y - ringY) > 0.1) frame = requestAnimationFrame(animate)
      else frame = 0
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      x = event.clientX
      y = event.clientY
      if (!visible) {
        ringX = x
        ringY = y
        setVisible(true)
      }
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      if (!frame) frame = requestAnimationFrame(animate)
    }

    const onOver = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null
      const state = target?.closest(TEXT_INPUT) ? 'text' : target?.closest(INTERACTIVE) ? 'hover' : ''
      ring.dataset.state = state
      dot.dataset.state = state
    }

    const onDown = () => {
      ring.dataset.pressed = 'true'
    }
    const onUp = () => {
      delete ring.dataset.pressed
    }
    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    root.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      root.removeEventListener('pointerleave', onLeave)
      root.classList.remove('has-custom-cursor')
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] h-9 w-9 rounded-full border border-primary-soft/70 opacity-0 transition-[width,height,background-color,border-color,opacity,border-radius] duration-300 ease-out data-[pressed=true]:h-7 data-[pressed=true]:w-7 data-[state=hover]:h-14 data-[state=hover]:w-14 data-[state=hover]:border-secondary/80 data-[state=hover]:bg-secondary/10 data-[state=text]:opacity-0!"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-secondary opacity-0 transition-opacity duration-200 data-[state=text]:opacity-0!"
      />
    </>
  )
}
