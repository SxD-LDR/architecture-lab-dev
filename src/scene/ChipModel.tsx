import type { ThreeEvent } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { Matrix4, type InstancedMesh } from 'three'
import { chipParts, type ChipPart } from '../features/architecture/chipParts'

type BoxSpec = {
  position: [number, number, number]
  size: [number, number, number]
  color: string
  metalness?: number
}

const cores = [-0.66, 0.66].flatMap((x) =>
  [-0.47, 0.47].map((z) => ({ x, z })),
)
const contactIndices = Array.from({ length: 16 }, (_, index) => index)
const sideContactIndices = contactIndices.slice(0, 12)
const sides = [-1, 1]
const fins = [-1.52, -1.14, -0.76, -0.38, 0, 0.38, 0.76, 1.14, 1.52]
const contactTransforms = [
  ...contactIndices.flatMap((index) => sides.map((side) =>
    new Matrix4().makeTranslation(-1.92 + index * 0.256, 0.026, side * 1.91))),
  ...sideContactIndices.flatMap((index) => sides.map((side) =>
    new Matrix4().makeRotationY(Math.PI / 2).setPosition(side * 2.49, 0.026, -1.33 + index * 0.242))),
]

function attachContacts(mesh: InstancedMesh | null) {
  if (!mesh) return
  contactTransforms.forEach((matrix, index) => mesh.setMatrixAt(index, matrix))
  mesh.instanceMatrix.needsUpdate = true
}

function HardwareBox({ position, size, color, metalness = 0.35 }: BoxSpec) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.47} metalness={metalness} />
    </mesh>
  )
}

function buildTraces() {
  const vertices: number[] = []
  for (const index of contactIndices) {
    const pin = -1.92 + index * 0.256
    const innerPin = pin * 0.76
    for (const sign of sides) {
      vertices.push(pin, 0.014, sign * 1.91, pin, 0.014, sign * 1.66)
      vertices.push(pin, 0.014, sign * 1.66, innerPin, 0.014, sign * 1.28)
    }
  }
  for (const index of sideContactIndices) {
    const pin = -1.33 + index * 0.242
    const innerPin = pin * 0.7
    for (const sign of sides) {
      vertices.push(sign * 2.49, 0.014, pin, sign * 2.2, 0.014, pin)
      vertices.push(sign * 2.2, 0.014, pin, sign * 1.68, 0.014, innerPin)
    }
  }
  return new Float32Array(vertices)
}

const traceVertices = buildTraces()

interface ChipModelProps {
  selected: ChipPart
  onSelect: (part: ChipPart) => void
}

export default function ChipModel({ selected, onSelect }: ChipModelProps) {
  function select(part: ChipPart) {
    return (event: ThreeEvent<MouseEvent>) => {
      event.stopPropagation()
      if (event.delta < 5) onSelect(part)
    }
  }

  function colorFor(part: ChipPart) {
    return selected === part ? '#73cfff' : chipParts[part].color
  }

  return (
    <group>
      <group onClick={select('substrate')}>
        <RoundedBox args={[5.16, 0.24, 4]} position={[0, -0.13, 0]} radius={0.09} smoothness={2}>
          <meshStandardMaterial color={selected === 'substrate' ? '#316875' : '#243e42'} roughness={0.64} metalness={0.28} />
        </RoundedBox>
        <RoundedBox args={[5.22, 0.1, 4.06]} position={[0, -0.29, 0]} radius={0.04} smoothness={2}>
          <meshStandardMaterial color="#657682" roughness={0.5} metalness={0.6} />
        </RoundedBox>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[traceVertices, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color={colorFor('substrate')} transparent opacity={0.8} />
        </lineSegments>
        <instancedMesh ref={attachContacts} args={[undefined, undefined, contactTransforms.length]}>
          <boxGeometry args={[0.133, 0.032, 0.09]} />
          <meshStandardMaterial color="#bf9f63" roughness={0.47} metalness={0.35} />
        </instancedMesh>
      </group>

      <group position={[0, 0, 0.13]}>
        <RoundedBox args={[3.58, 0.18, 2.61]} position={[0, 0.086, 0]} radius={0.065} smoothness={2}>
          <meshStandardMaterial color="#707d8c" metalness={0.62} roughness={0.43} />
        </RoundedBox>
        <HardwareBox position={[0, 0.18, 0]} size={[3.4, 0.05, 2.43]} color="#1a303e" />

        <group onClick={select('cores')}>
          {cores.map(({ x, z }) => (
            <group key={`${x},${z}`} position={[x, 0.25, z]}>
              <HardwareBox position={[0, 0, 0]} size={[1.06, 0.115, 0.72]} color={colorFor('cores')} />
              {[-0.19, 0, 0.19].map((track) => (
                <HardwareBox key={track} position={[0.03, 0.061, track]} size={[0.76, 0.012, 0.038]} color="#233e56" />
              ))}
            </group>
          ))}
        </group>

        <group onClick={select('cache')}>
          {[-1.43, 1.43].map((x) => (
            <group key={x}>
              <HardwareBox position={[x, 0.244, 0]} size={[0.35, 0.11, 1.72]} color={colorFor('cache')} />
              {[-0.58, -0.29, 0, 0.29, 0.58].map((z) => (
                <HardwareBox key={z} position={[x, 0.304, z]} size={[0.25, 0.014, 0.095]} color="#7c623d" />
              ))}
            </group>
          ))}
        </group>

        <group onClick={select('interconnect')}>
          <HardwareBox position={[0, 0.231, 0]} size={[3.15, 0.067, 0.116]} color={colorFor('interconnect')} metalness={0.12} />
          <HardwareBox position={[0, 0.229, 0]} size={[0.095, 0.067, 1.85]} color={colorFor('interconnect')} metalness={0.12} />
        </group>
      </group>

      <group position={[0, 0.99, -1.88]} onClick={select('heatsink')}>
        <RoundedBox args={[3.45, 0.165, 1.13]} radius={0.06} smoothness={2}>
          <meshStandardMaterial color={colorFor('heatsink')} metalness={0.55} roughness={0.38} />
        </RoundedBox>
        {fins.map((x) => (
          <HardwareBox key={x} position={[x, 0.25, 0]} size={[0.12, 0.47, 1.03]} color={colorFor('heatsink')} metalness={0.52} />
        ))}
      </group>
    </group>
  )
}
