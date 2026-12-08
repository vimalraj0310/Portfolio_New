import { PointMaterial } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, type RefObject } from 'react'
import { Color, type BufferAttribute, type Points } from 'three'
import { createRandom } from './random'

interface DataStreamsProps {
  /** Current vertical spread of the layers (1 = resting). */
  spreadRef: RefObject<number>
  layerGap: number
  reducedMotion: boolean
}

const LANES: Array<[number, number]> = [
  [-1.05, -0.62],
  [1.05, -0.62],
  [-1.05, 0.62],
  [1.05, 0.62],
  [0, 0.86],
  [0, -0.86],
]
const PER_LANE = 6
const COUNT = LANES.length * PER_LANE
const UP_COLOR = new Color('#00D4FF')
const DOWN_COLOR = new Color('#A78BFA')

/** Packets travelling between the database, API and UI layers (requests down, responses up). */
export function DataStreams({ spreadRef, layerGap, reducedMotion }: DataStreamsProps) {
  const pointsRef = useRef<Points>(null)

  const { positions, colors, phases, speeds, directions } = useMemo(() => {
    const random = createRandom(42)
    const positionArray = new Float32Array(COUNT * 3)
    const colorArray = new Float32Array(COUNT * 3)
    const phaseArray = new Float32Array(COUNT)
    const speedArray = new Float32Array(COUNT)
    const directionArray = new Int8Array(COUNT)
    for (let i = 0; i < COUNT; i++) {
      const [x, z] = LANES[Math.floor(i / PER_LANE)]
      positionArray[i * 3] = x
      positionArray[i * 3 + 2] = z
      phaseArray[i] = random()
      speedArray[i] = 0.18 + random() * 0.14
      directionArray[i] = i % 2 === 0 ? 1 : -1
      const color = directionArray[i] > 0 ? UP_COLOR : DOWN_COLOR
      colorArray[i * 3] = color.r
      colorArray[i * 3 + 1] = color.g
      colorArray[i * 3 + 2] = color.b
    }
    return { positions: positionArray, colors: colorArray, phases: phaseArray, speeds: speedArray, directions: directionArray }
  }, [])

  useFrame((state) => {
    const points = pointsRef.current
    if (!points) return
    const attribute = points.geometry.getAttribute('position') as BufferAttribute
    const array = attribute.array as Float32Array
    const top = layerGap * spreadRef.current
    const bottom = -top
    const time = reducedMotion ? 0 : state.clock.elapsedTime
    for (let i = 0; i < COUNT; i++) {
      const progress = (time * speeds[i] + phases[i]) % 1
      const t = directions[i] > 0 ? progress : 1 - progress
      array[i * 3 + 1] = bottom + (top - bottom) * t
    }
    attribute.needsUpdate = true
  })

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <PointMaterial transparent vertexColors size={0.075} sizeAttenuation depthWrite={false} toneMapped={false} />
    </points>
  )
}
