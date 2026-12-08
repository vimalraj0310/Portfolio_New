import { PointMaterial } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { Color, MathUtils, type Points } from 'three'
import { createRandom } from './random'
import { useWindowPointer } from './useWindowPointer'

interface ParticleFieldProps {
  count: number
  reducedMotion: boolean
}

const PALETTE = ['#8B5CF6', '#A78BFA', '#00D4FF', '#67E8F9', '#F8FAFC'].map((hex) => new Color(hex))

/** Ambient star-dust behind the scene with slow drift and pointer parallax. */
export function ParticleField({ count, reducedMotion }: ParticleFieldProps) {
  const pointsRef = useRef<Points>(null)
  const pointer = useWindowPointer()

  const { positions, colors } = useMemo(() => {
    const random = createRandom(1337)
    const positionArray = new Float32Array(count * 3)
    const colorArray = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positionArray[i * 3] = (random() - 0.5) * 30
      positionArray[i * 3 + 1] = (random() - 0.5) * 17
      positionArray[i * 3 + 2] = -14 + random() * 16
      const color = PALETTE[Math.floor(random() * PALETTE.length)]
      const intensity = 0.55 + random() * 0.45
      colorArray[i * 3] = color.r * intensity
      colorArray[i * 3 + 1] = color.g * intensity
      colorArray[i * 3 + 2] = color.b * intensity
    }
    return { positions: positionArray, colors: colorArray }
  }, [count])

  useFrame((state, delta) => {
    const points = pointsRef.current
    if (!points || reducedMotion) return
    points.rotation.y += delta * 0.012
    points.rotation.x = Math.sin(state.clock.elapsedTime * 0.06) * 0.05
    points.position.x = MathUtils.damp(points.position.x, pointer.current.x * 0.45, 2, delta)
    points.position.y = MathUtils.damp(points.position.y, -pointer.current.y * 0.3, 2, delta)
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <PointMaterial transparent vertexColors size={0.05} sizeAttenuation depthWrite={false} toneMapped={false} opacity={0.9} />
    </points>
  )
}
