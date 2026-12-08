/**
 * Coordinates the initial loading experience: the HTML loader (index.html)
 * stays up until the app has rendered and fonts are ready, then fades out and
 * notifies listeners (e.g. the hero entrance animation, the 3D scene loader).
 */

const MIN_LOADER_MS = 550
const MAX_FONT_WAIT_MS = 1400

let ready = false
const listeners = new Set<() => void>()

export function isAppReady(): boolean {
  return ready
}

export function onAppReady(callback: () => void): () => void {
  if (ready) {
    callback()
    return () => {}
  }
  listeners.add(callback)
  return () => {
    listeners.delete(callback)
  }
}

function markReady(): void {
  if (ready) return
  ready = true
  listeners.forEach((listener) => listener())
  listeners.clear()
}

let started = false

/** Call once after the first render. Safe to call multiple times. */
export function revealApp(): void {
  if (started) return
  started = true

  const loader = document.getElementById('app-loader')
  const fontsReady = document.fonts?.ready ?? Promise.resolve()
  const timeout = new Promise((resolve) => window.setTimeout(resolve, MAX_FONT_WAIT_MS))

  void Promise.race([fontsReady, timeout]).then(() => {
    const wait = Math.max(0, MIN_LOADER_MS - performance.now())
    window.setTimeout(() => {
      if (loader) {
        loader.classList.add('is-hidden')
        window.setTimeout(() => loader.remove(), 700)
      }
      markReady()
    }, wait)
  })
}
