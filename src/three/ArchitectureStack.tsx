import { Html } from '@react-three/drei'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { BoxGeometry, BufferGeometry, EdgesGeometry, Float32BufferAttribute, MathUtils, Vector3, type Camera, type Group, type Object3D } from 'three'
import { CodeGlyph } from './CodeGlyph'
import { DataStreams } from './DataStreams'
import { SignalRings } from './SignalRings'
import { useWindowPointer } from './useWindowPointer'

const LAYER_GAP = 1.2
const BASE_ROTATION_Y = -0.62

interface LayerConfig {
  id: 'ui' | 'api' | 'db'
  label: string
  detail: string
  color: string
  offset: number
}

const LAYERS: LayerConfig[] = [
  { id: 'ui', label: 'Frontend', detail: 'React.js', color: '#8B5CF6', offset: 1 },
  { id: 'api', label: 'API', detail: 'Node.js · Express', color: '#60A5FA', offset: 0 },
  { id: 'db', label: 'Database', detail: 'SQL Server', color: '#00D4FF', offset: -1 },
]

/** Widest label pill (≈ "API · Node.js · Express" at 11px mono) plus breathing room from the edge. */
const LABEL_SAFE_WIDTH = 200
const labelAnchor = new Vector3()

/** Projects a label's anchor to screen space, keeping the pill fully inside the canvas on narrower desktops. */
function clampedLabelPosition(el: Object3D, camera: Camera, size: { width: number; height: number }): number[] {
  labelAnchor.setFromMatrixPosition(el.matrixWorld).project(camera)
  const x = (labelAnchor.x + 1) * (size.width / 2)
  const y = (1 - labelAnchor.y) * (size.height / 2)
  return [Math.min(x, size.width - LABEL_SAFE_WIDTH), y]
}

interface ArchitectureStackProps {
  reducedMotion: boolean
  showLabels: boolean
  labelPortal: RefObject<HTMLElement | null>
}

export function ArchitectureStack({ reducedMotion, showLabels, labelPortal }: ArchitectureStackProps) {
  const groupRef = useRef<Group>(null)
  const layerRefs = useRef<Array<Group | null>>([])
  const spreadRef = useRef(1)
  const [hovered, setHovered] = useState<LayerConfig['id'] | null>(null)
  const pointer = useWindowPointer()

  const size = useThree((state) => state.size)
  const viewport = useThree((state) => state.viewport)
  const invalidate = useThree((state) => state.invalidate)

  const slabGeometry = useMemo(() => new BoxGeometry(2.8, 0.08, 2), [])
  const slabEdges = useMemo(() => new EdgesGeometry(slabGeometry), [slabGeometry])
  useEffect(
    () => () => {
      slabGeometry.dispose()
      slabEdges.dispose()
    },
    [slabGeometry, slabEdges],
  )

  // Responsive placement: right of the copy on desktop, centred behind it on smaller screens.
  const wide = size.width >= 1024
  const position: [number, number, number] = wide
    ? [viewport.width * 0.23, -0.15, 0]
    : [0, size.width < 640 ? -0.9 : -0.5, 0]
  const scale = wide ? Math.min(1.05, viewport.width / 12) : Math.min(0.82, viewport.width / 6)

  useEffect(() => {
    if (reducedMotion) invalidate()
  }, [hovered, reducedMotion, invalidate])

  useFrame((state, delta) => {
    const group = groupRef.current
    if (!group) return
    const time = state.clock.elapsedTime
    const targetSpread = hovered ? 1.32 : 1
    spreadRef.current = reducedMotion ? targetSpread : MathUtils.damp(spreadRef.current, targetSpread, 5, delta)

    layerRefs.current.forEach((layer, index) => {
      if (!layer) return
      const bob = reducedMotion ? 0 : Math.sin(time * 0.9 + index * 0.9) * 0.04
      layer.position.y = LAYERS[index].offset * LAYER_GAP * spreadRef.current + bob
    })

    if (reducedMotion) return
    const idle = Math.sin(time * 0.22) * 0.12
    group.rotation.y = MathUtils.damp(group.rotation.y, BASE_ROTATION_Y + idle + pointer.current.x * 0.35, 3, delta)
    group.rotation.x = MathUtils.damp(group.rotation.x, pointer.current.y * 0.12, 3, delta)
  })

  const handleOver = (id: LayerConfig['id']) => (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    setHovered(id)
  }
  const handleOut = (id: LayerConfig['id']) => () => {
    setHovered((current) => (current === id ? null : current))
  }

  return (
    <group position={position} scale={scale}>
      <group ref={groupRef} rotation={[0, BASE_ROTATION_Y, 0]}>
        {LAYERS.map((layer, index) => {
          const active = hovered === layer.id
          return (
            <group
              key={layer.id}
              ref={(node) => {
                layerRefs.current[index] = node
              }}
              position-y={layer.offset * LAYER_GAP}
            >
              <mesh geometry={slabGeometry} onPointerOver={handleOver(layer.id)} onPointerOut={handleOut(layer.id)}>
                <meshStandardMaterial
                  color="#0E1528"
                  metalness={0.45}
                  roughness={0.32}
                  transparent
                  opacity={0.9}
                  emissive={layer.color}
                  emissiveIntensity={active ? 0.28 : 0.07}
                />
              </mesh>
              <lineSegments geometry={slabEdges}>
                <lineBasicMaterial color={layer.color} transparent opacity={active ? 1 : 0.75} toneMapped={false} />
              </lineSegments>

              {layer.id === 'ui' ? <InterfaceDetails color={layer.color} /> : null}
              {layer.id === 'api' ? <ApiDetails color={layer.color} reducedMotion={reducedMotion} /> : null}
              {layer.id === 'db' ? <DatabaseDetails color={layer.color} /> : null}

              {showLabels ? (
                <Html
                  position={[1.55, 0.06, 1.05]}
                  portal={labelPortal as RefObject<HTMLElement>}
                  zIndexRange={[5, 0]}
                  pointerEvents="none"
                  calculatePosition={clampedLabelPosition}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[11px] leading-none backdrop-blur-sm transition-all duration-300"
                    style={{
                      borderColor: `${layer.color}${active ? 'cc' : '55'}`,
                      background: active ? `${layer.color}26` : 'rgba(8,11,18,0.55)',
                      color: active ? '#F8FAFC' : '#CBD5E1',
                    }}
                  >
                    {layer.label}
                    <span style={{ color: layer.color }}> · {layer.detail}</span>
                  </div>
                </Html>
              ) : null}
            </group>
          )
        })}

        <DataStreams spreadRef={spreadRef} layerGap={LAYER_GAP} reducedMotion={reducedMotion} />
        <SignalRings spreadRef={spreadRef} layerGap={LAYER_GAP} color="#00D4FF" reducedMotion={reducedMotion} />
        <CodeGlyph position={[-2.15, 2.1, 0.4]} reducedMotion={reducedMotion} />
      </group>
    </group>
  )
}

/** Top layer: a stylised app layout with KPI cards and a 3D bar chart. */
function InterfaceDetails({ color }: { color: string }) {
  const bars = [0.1, 0.18, 0.13, 0.24, 0.2, 0.3]
  return (
    <group position-y={0.055}>
      <mesh position={[0, 0, -0.72]}>
        <boxGeometry args={[2.4, 0.02, 0.2]} />
        <meshBasicMaterial color={color} transparent opacity={0.55} toneMapped={false} />
      </mesh>
      <mesh position={[-0.92, 0, 0.12]}>
        <boxGeometry args={[0.5, 0.02, 1.3]} />
        <meshBasicMaterial color={color} transparent opacity={0.25} toneMapped={false} />
      </mesh>
      {[-0.25, 0.4, 1.05].map((x) => (
        <mesh key={x} position={[x, 0, -0.25]}>
          <boxGeometry args={[0.55, 0.03, 0.42]} />
          <meshBasicMaterial color={color} transparent opacity={0.42} toneMapped={false} />
        </mesh>
      ))}
      <mesh position={[0.4, 0, 0.45]}>
        <boxGeometry args={[1.85, 0.02, 0.6]} />
        <meshBasicMaterial color="#00D4FF" transparent opacity={0.12} toneMapped={false} />
      </mesh>
      {bars.map((height, index) => (
        <mesh key={index} position={[-0.32 + index * 0.29, height / 2, 0.47]}>
          <boxGeometry args={[0.13, height, 0.13]} />
          <meshBasicMaterial color="#00D4FF" transparent opacity={0.8} toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}

const API_NODES: Array<[number, number]> = [
  [0, 0],
  [-0.85, -0.5],
  [0.85, -0.5],
  [-0.85, 0.5],
  [0.85, 0.5],
]

/** Middle layer: a hub-and-spoke service graph with pulsing nodes. */
function ApiDetails({ color, reducedMotion }: { color: string; reducedMotion: boolean }) {
  const nodeRefs = useRef<Array<Group | null>>([])
  const lineGeometry = useMemo(() => {
    const geometry = new BufferGeometry()
    const vertices: number[] = []
    for (let i = 1; i < API_NODES.length; i++) {
      vertices.push(0, 0.11, 0, API_NODES[i][0], 0.11, API_NODES[i][1])
    }
    vertices.push(-0.85, 0.11, -0.5, -0.85, 0.11, 0.5, 0.85, 0.11, -0.5, 0.85, 0.11, 0.5)
    geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3))
    return geometry
  }, [])
  useEffect(() => () => lineGeometry.dispose(), [lineGeometry])

  useFrame((state) => {
    if (reducedMotion) return
    const time = state.clock.elapsedTime
    nodeRefs.current.forEach((node, index) => {
      if (!node) return
      node.scale.setScalar(1 + Math.sin(time * 2.2 + index * 1.3) * 0.18)
    })
  })

  return (
    <group>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color={color} transparent opacity={0.55} toneMapped={false} />
      </lineSegments>
      {API_NODES.map(([x, z], index) => (
        <group
          key={index}
          position={[x, 0.11, z]}
          ref={(node) => {
            nodeRefs.current[index] = node
          }}
        >
          <mesh>
            <sphereGeometry args={[index === 0 ? 0.11 : 0.075, 20, 20]} />
            <meshBasicMaterial color={index === 0 ? '#F8FAFC' : color} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/** Bottom layer: the classic stacked-cylinder database icon. */
function DatabaseDetails({ color }: { color: string }) {
  return (
    <group>
      {[0.13, 0.3, 0.47].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <cylinderGeometry args={[0.42, 0.42, 0.13, 40]} />
          <meshStandardMaterial color="#0B2233" emissive={color} emissiveIntensity={0.35} metalness={0.3} roughness={0.4} />
        </mesh>
      ))}
      {[-0.95, 0.95].map((x) => (
        <mesh key={x} position={[x, 0.06, 0]}>
          <boxGeometry args={[0.5, 0.03, 1.2]} />
          <meshBasicMaterial color={color} transparent opacity={0.22} toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}
