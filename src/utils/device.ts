export type DeviceTier = 'low' | 'mid' | 'high'

interface NavigatorWithHints extends Navigator {
  deviceMemory?: number
  connection?: { saveData?: boolean }
}

let cachedTier: DeviceTier | null = null

/**
 * Rough capability tier used to scale the 3D scene:
 *  - low:  skip WebGL entirely (Data Saver, ≤2 cores or ≤2 GB memory)
 *  - mid:  reduced particles, DPR 1, no antialiasing (phones, ≤4 cores)
 *  - high: full quality
 */
export function getDeviceTier(): DeviceTier {
  if (cachedTier) return cachedTier
  if (typeof window === 'undefined') return 'mid'

  const nav = navigator as NavigatorWithHints
  const cores = nav.hardwareConcurrency ?? 4
  const memory = nav.deviceMemory ?? 4
  const saveData = nav.connection?.saveData ?? false
  const smallScreen = window.matchMedia('(max-width: 767px)').matches
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches

  if (saveData || cores <= 2 || memory <= 2) cachedTier = 'low'
  else if (smallScreen || coarsePointer || cores <= 4 || memory <= 4) cachedTier = 'mid'
  else cachedTier = 'high'

  return cachedTier
}

let cachedWebGL: boolean | null = null

const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i

/**
 * True when the browser can give us a *hardware-accelerated* WebGL context.
 * `failIfMajorPerformanceCaveat` makes the browser refuse software fallbacks
 * (e.g. SwiftShader on machines without GPU acceleration), where a 3D scene
 * would run at a few frames per second; those visitors get the static visual.
 * This creates a short-lived context, so call it lazily (not during render).
 */
export function supportsWebGL(): boolean {
  if (cachedWebGL !== null) return cachedWebGL
  try {
    const canvas = document.createElement('canvas')
    const attributes: WebGLContextAttributes = { failIfMajorPerformanceCaveat: true, powerPreference: 'high-performance' }
    const context = canvas.getContext('webgl2', attributes) ?? canvas.getContext('webgl', attributes)
    if (!context) {
      cachedWebGL = false
      return cachedWebGL
    }
    // Firefox exposes the real renderer via RENDERER (and warns about the debug extension);
    // Chromium masks it as "WebKit WebGL", so only then ask the extension.
    let renderer = String(context.getParameter(context.RENDERER))
    if (/^webkit webgl$/i.test(renderer)) {
      const debugInfo = context.getExtension('WEBGL_debug_renderer_info')
      if (debugInfo) renderer = String(context.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL))
    }
    cachedWebGL = !SOFTWARE_RENDERER.test(renderer)
    context.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    cachedWebGL = false
  }
  return cachedWebGL
}

/** Run a callback when the main thread is idle (with a timeout fallback). Returns a cancel function. */
export function whenIdle(callback: () => void, timeout = 1500): () => void {
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(callback, { timeout })
    return () => window.cancelIdleCallback(id)
  }
  const id = globalThis.setTimeout(callback, 200)
  return () => globalThis.clearTimeout(id)
}
