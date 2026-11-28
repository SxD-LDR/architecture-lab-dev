import { OrbitControls } from '@react-three/drei'
import { Canvas, useThree } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useRef, type ComponentRef } from 'react'
import { MathUtils, Spherical, Vector3 } from 'three'
import type { ChipPart, ViewCommand } from '../features/architecture/chipParts'
import ChipModel from './ChipModel'

const cameraStart: [number, number, number] = [5.6, 4.8, 6.5]
const distanceLimits = { min: 6.4, max: 15 }

function CameraControls({ command }: { command: ViewCommand }) {
  const orbitRef = useRef<ComponentRef<typeof OrbitControls>>(null)
  const { camera, invalidate, gl } = useThree()

  useLayoutEffect(() => {
    const orbit = orbitRef.current
    if (!orbit || command.revision === 0) return

    if (command.action === 'reset') {
      orbit.target.set(0, 0, 0)
      camera.position.set(...cameraStart)
    } else {
      const offset = new Vector3().subVectors(camera.position, orbit.target)
      const spherical = new Spherical().setFromVector3(offset)
      if (command.action === 'rotate-left' || command.action === 'rotate-right') {
        spherical.theta += (command.action === 'rotate-left' ? -1 : 1) * Math.PI / 10
      } else {
        const zoom = command.action === 'zoom-in' ? 0.88 : 1 / 0.88
        spherical.radius = MathUtils.clamp(spherical.radius * zoom, distanceLimits.min, distanceLimits.max)
      }
      camera.position.copy(orbit.target).add(offset.setFromSpherical(spherical))
    }

    orbit.update()
    invalidate()
  }, [camera, command, invalidate])

  return (
    <OrbitControls
      ref={orbitRef}
      domElement={gl.domElement}
      enableDamping={false}
      enablePan={false}
      enableZoom={false}
      minDistance={distanceLimits.min}
      maxDistance={distanceLimits.max}
      minPolarAngle={0.22}
      maxPolarAngle={1.48}
    />
  )
}

function ContextObserver({ onFailure }: { onFailure: () => void }) {
  const canvas = useThree((state) => state.gl.domElement)

  useEffect(() => {
    function onLost(event: Event) {
      event.preventDefault()
      onFailure()
    }
    canvas.addEventListener('webglcontextlost', onLost)
    return () => canvas.removeEventListener('webglcontextlost', onLost)
  }, [canvas, onFailure])

  return null
}

interface ChipSceneProps {
  selected: ChipPart
  command: ViewCommand
  onSelect: (part: ChipPart) => void
  onFailure: () => void
}

export default function ChipScene({ selected, command, onSelect, onFailure }: ChipSceneProps) {
  return (
    <div className="chip-scene" data-testid="chip-scene" aria-hidden="true">
      <Canvas
        camera={{ position: cameraStart, fov: 36 }}
        dpr={[1, 1.5]}
        frameloop="demand"
      >
        <hemisphereLight args={['#e9f2ff', '#384356', 2.1]} />
        <directionalLight color="#f3f8ff" intensity={2.35} position={[3, 7, 4]} />
        <directionalLight color="#759fdd" intensity={1.25} position={[-5, 4, -3]} />
        <gridHelper args={[24, 48, '#293848', '#243342']} position={[0, -0.38, 0]} />
        <ChipModel selected={selected} onSelect={onSelect} />
        <CameraControls command={command} />
        <ContextObserver onFailure={onFailure} />
      </Canvas>
    </div>
  )
}
