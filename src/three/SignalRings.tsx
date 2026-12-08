import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { DoubleSide, RingGeometry, type Mesh, type MeshBasicMaterial } from 'three'

interface SignalRingsProps {
  spreadRef: RefObject<number>
  layerGap: number
  color: string
  reducedMotion: boolean
}

const RINGS = 3

/** Expanding radio-wave rings around the data layer — a nod to RFID. */
export function SignalRings({ spreadRef, layerGap, color, reducedMotion }: SignalRingsProps) {
  const meshes = useRef<Array<Mesh | null>>([])
  const geometry = useMemo(() => new RingGeometry(0.985, 1, 96), [])
  useEffect(() => () => geometry.dispose(), [geometry])

  useFrame((state) => {
    const time = state.clock.elapsedTime
    meshes.current.forEach((mesh, index) => {
      if (!mesh) return
      const progress = reducedMotion ? 0.25 + index * 0.25 : (time * 0.28 + index / RINGS) % 1
      mesh.scale.setScalar(1.55 + progress * 1.7)
      mesh.position.y = -layerGap * spreadRef.current - 0.06
      const material = mesh.material as MeshBasicMaterial
      material.opacity = (1 - progress) * 0.45
    })
  })

  return (
    <group>
      {Array.from({ length: RINGS }, (_, index) => (
        <mesh
          key={index}
          ref={(mesh) => {
            meshes.current[index] = mesh
          }}
          geometry={geometry}
          rotation-x={-Math.PI / 2}
        >
          <meshBasicMaterial color={color} transparent opacity={0.4} depthWrite={false} side={DoubleSide} toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}
