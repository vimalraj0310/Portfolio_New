import { Float } from '@react-three/drei'

interface CodeGlyphProps {
  position: [number, number, number]
  reducedMotion: boolean
}

/** [x, y, rotationZ, length] for each stroke of "</>" built from thin boxes (no font loading). */
const STROKES: Array<[number, number, number, number]> = [
  [-0.42, 0.085, -1.0, 0.35],
  [-0.42, -0.085, 1.0, 0.35],
  [0, 0, -0.38, 0.54],
  [0.42, 0.085, 1.0, 0.35],
  [0.42, -0.085, -1.0, 0.35],
]

export function CodeGlyph({ position, reducedMotion }: CodeGlyphProps) {
  return (
    <Float
      speed={reducedMotion ? 0 : 1.4}
      rotationIntensity={reducedMotion ? 0 : 0.35}
      floatIntensity={reducedMotion ? 0 : 0.7}
    >
      <group position={position}>
        {STROKES.map(([x, y, rotationZ, length], index) => (
          <mesh key={index} position={[x, y, 0]} rotation-z={rotationZ}>
            <boxGeometry args={[0.07, length, 0.07]} />
            <meshBasicMaterial color={index === 2 ? '#00D4FF' : '#A78BFA'} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </Float>
  )
}
