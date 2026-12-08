import { PerformanceMonitor } from '@react-three/drei'
import { Canvas, useThree } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { cn } from '@/utils/cn'
import { ArchitectureStack } from './ArchitectureStack'
import { ParticleField } from './ParticleField'

export interface HeroSceneProps {
  /** Pause rendering entirely while the hero is off-screen. */
  active: boolean
  reducedMotion: boolean
  tier: 'mid' | 'high'
  showLabels: boolean
  /** Element that receives pointer events (the hero section), so the canvas can sit behind content. */
  eventSource: RefObject<HTMLElement | null>
  onReady: () => void
  className?: string
}

function CameraTarget() {
  const camera = useThree((state) => state.camera)
  useLayoutEffect(() => {
    camera.lookAt(0, 0, 0)
  }, [camera])
  return null
}

/**
 * Compiles every shader program before the first frame. With KHR_parallel_shader_compile
 * (Chrome, Edge, Firefox) this happens off the main thread, so the page stays responsive
 * instead of freezing while the GPU driver links programs on first render.
 */
function Precompile({ onDone }: { onDone: (done: boolean) => void }) {
  const gl = useThree((state) => state.gl)
  const scene = useThree((state) => state.scene)
  const camera = useThree((state) => state.camera)
  useEffect(() => {
    let cancelled = false
    gl.compileAsync(scene, camera)
      .catch(() => undefined)
      .then(() => {
        if (!cancelled) onDone(true)
      })
    return () => {
      cancelled = true
    }
  }, [gl, scene, camera, onDone])
  return null
}

/** Starts the render loop again whenever the frameloop mode changes (e.g. hero scrolls back into view). */
function FrameloopSync({ frameloop }: { frameloop: 'always' | 'demand' | 'never' }) {
  const invalidate = useThree((state) => state.invalidate)
  useEffect(() => {
    if (frameloop !== 'never') invalidate()
  }, [frameloop, invalidate])
  return null
}

/**
 * The hero's WebGL scene. Loaded with React.lazy after the page is idle, so
 * three.js never blocks the first render.
 */
export default function HeroScene({ active, reducedMotion, tier, showLabels, eventSource, onReady, className }: HeroSceneProps) {
  const maxDpr = tier === 'high' ? 1.75 : 1.25
  const [dpr, setDpr] = useState(() => Math.min(window.devicePixelRatio || 1, maxDpr))
  const labelPortal = useRef<HTMLDivElement>(null)
  const [compiled, setCompiled] = useState(false)
  const frameloop = !compiled ? 'never' : reducedMotion ? 'demand' : active ? 'always' : 'never'

  // Reveal the canvas once the first frame with compiled shaders is on screen.
  useEffect(() => {
    if (!compiled) return
    let inner = 0
    const outer = window.requestAnimationFrame(() => {
      inner = window.requestAnimationFrame(onReady)
    })
    return () => {
      window.cancelAnimationFrame(outer)
      window.cancelAnimationFrame(inner)
    }
  }, [compiled, onReady])

  return (
    <div ref={labelPortal} className={cn('absolute inset-0', className)}>
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 2.2, 9.5], fov: 36, near: 0.1, far: 60 }}
        gl={{ antialias: tier === 'high', alpha: true, powerPreference: 'high-performance', stencil: false }}
        frameloop={frameloop}
        eventSource={eventSource}
        eventPrefix="client"
      >
        <PerformanceMonitor
          flipflops={3}
          onDecline={() => setDpr(1)}
          onIncline={() => setDpr(Math.min(window.devicePixelRatio || 1, maxDpr))}
          onFallback={() => setDpr(1)}
        />
        <CameraTarget />
        <ambientLight intensity={0.55} />
        <directionalLight position={[3, 6, 4]} intensity={1.4} color="#C4B5FD" />
        <pointLight position={[-4, 0.5, 3]} intensity={22} distance={16} color="#00D4FF" />
        <ArchitectureStack reducedMotion={reducedMotion} showLabels={showLabels} labelPortal={labelPortal} />
        <ParticleField count={tier === 'high' ? 900 : 420} reducedMotion={reducedMotion} />
        <Precompile onDone={setCompiled} />
        <FrameloopSync frameloop={frameloop} />
      </Canvas>
    </div>
  )
}
