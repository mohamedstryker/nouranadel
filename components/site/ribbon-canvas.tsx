'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useCallback, useEffect, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const PALETTE_HEX = ['#FF3DA5', '#D62AD0', '#7B2FF7'] as const
const PALETTE = PALETTE_HEX.map((hex) => new THREE.Color(hex))
const LIME = new THREE.Color('#C6FF00')

// Kept modest on purpose: the coil still reads as smooth at these counts and
// costs roughly half the vertices of the original (320 x 40).
const TUBULAR_SEGMENTS = 240
const RADIAL_SEGMENTS = 24
const BURST_COUNT = 22
const BURST_DURATION_S = 1.2

type Pointer = { x: number; y: number }
type Burst = { id: number; origin: THREE.Vector3 }

function gradientAt(t: number, target: THREE.Color) {
  const scaled = t * PALETTE.length
  const index = Math.floor(scaled) % PALETTE.length
  const next = (index + 1) % PALETTE.length
  return target.copy(PALETTE[index]).lerp(PALETTE[next], scaled - Math.floor(scaled))
}

class CoilCurve extends THREE.Curve<THREE.Vector3> {
  constructor() {
    super()
  }

  getPoint(t: number, target = new THREE.Vector3()) {
    const angle = t * Math.PI * 2 * 3.5
    const radius = 1.15 + 0.12 * Math.sin(angle * 2)
    return target.set(Math.cos(angle) * radius, (t - 0.5) * 3.2, Math.sin(angle) * radius)
  }
}

function createRibbonGeometry() {
  const geometry = new THREE.TubeGeometry(new CoilCurve(), TUBULAR_SEGMENTS, 0.26, RADIAL_SEGMENTS, false)
  const vertexCount = geometry.attributes.position.count
  const colors = new Float32Array(vertexCount * 3)
  const color = new THREE.Color()

  for (let i = 0; i < vertexCount; i++) {
    const ring = Math.floor(i / (RADIAL_SEGMENTS + 1))
    gradientAt((ring / TUBULAR_SEGMENTS) * 2, color)
    colors.set([color.r, color.g, color.b], i * 3)
  }

  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  return geometry
}

function fibonacciDirection(index: number, total: number) {
  const y = 1 - (index / (total - 1)) * 2
  const radius = Math.sqrt(1 - y * y)
  const theta = index * 2.399963
  return new THREE.Vector3(Math.cos(theta) * radius, y, Math.sin(theta) * radius)
}

const BURST_DIRECTIONS = Array.from({ length: BURST_COUNT }, (_, i) => fibonacciDirection(i, BURST_COUNT))

const ORBITS = Array.from({ length: 7 }, (_, i) => ({
  radius: 1.9 + (i % 3) * 0.35,
  speed: 0.22 + i * 0.05,
  phase: i * 1.7,
  height: (i % 2 === 0 ? 1 : -1) * (0.5 + i * 0.22),
  size: 0.1 + (i % 3) * 0.05,
  color: i === 3 ? LIME : PALETTE[i % PALETTE.length],
}))

function Environment() {
  const scene = useThree((state) => state.scene)
  const gl = useThree((state) => state.gl)

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl)
    const environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = environment
    return () => {
      scene.environment = null
      environment.dispose()
      pmremGenerator.dispose()
    }
  }, [gl, scene])

  return null
}

function Ribbon({
  pointer,
  scroll,
  onBurst,
}: {
  pointer: MutableRefObject<Pointer>
  scroll: MutableRefObject<number>
  onBurst: (origin: THREE.Vector3) => void
}) {
  const groupRef = useRef<THREE.Group>(null)
  const geometry = useMemo(createRibbonGeometry, [])
  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        vertexColors: true,
        roughness: 0.12,
        metalness: 0.1,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
        iridescence: 1,
        iridescenceIOR: 1.4,
        iridescenceThicknessRange: [180, 620],
        envMapIntensity: 1.3,
      }),
    [],
  )

  useEffect(() => {
    return () => {
      geometry.dispose()
      material.dispose()
    }
  }, [geometry, material])

  useFrame((state, delta) => {
    const group = groupRef.current
    if (!group) return

    const elapsed = state.clock.elapsedTime
    const { x: pointerX, y: pointerY } = pointer.current
    const stretch = 1 + Math.abs(pointerX) * 0.08

    group.rotation.y = THREE.MathUtils.damp(
      group.rotation.y,
      pointerX * 0.7 + elapsed * 0.16 + scroll.current * Math.PI,
      3,
      delta,
    )
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, pointerY * 0.4 + Math.sin(elapsed * 0.5) * 0.1, 3, delta)
    group.scale.x = THREE.MathUtils.damp(group.scale.x, stretch, 4, delta)
    group.scale.z = THREE.MathUtils.damp(group.scale.z, stretch, 4, delta)
    group.scale.y = THREE.MathUtils.damp(group.scale.y, 1 + scroll.current * 0.25, 4, delta)
  })

  return (
    <group ref={groupRef}>
      <mesh
        geometry={geometry}
        material={material}
        onPointerDown={(event) => {
          event.stopPropagation()
          onBurst(event.point)
        }}
      />
    </group>
  )
}

function FloatingSpheres({ pointer }: { pointer: MutableRefObject<Pointer> }) {
  const meshes = useRef<(THREE.Mesh | null)[]>([])
  const positions = useMemo(() => ORBITS.map(() => new THREE.Vector3()), [])
  const materials = useMemo(
    () =>
      ORBITS.map(
        (orbit) =>
          new THREE.MeshPhysicalMaterial({
            color: orbit.color,
            roughness: 0.2,
            metalness: 0.2,
            clearcoat: 1,
            iridescence: 0.6,
          }),
      ),
    [],
  )
  // One geometry shared by every sphere instead of seven separate copies.
  const sphereGeometry = useMemo(() => new THREE.SphereGeometry(1, 24, 24), [])
  const orbitPoint = useMemo(() => new THREE.Vector3(), [])
  const cursor = useMemo(() => new THREE.Vector3(), [])

  useEffect(() => {
    return () => {
      materials.forEach((material) => material.dispose())
      sphereGeometry.dispose()
    }
  }, [materials, sphereGeometry])

  useFrame((state, delta) => {
    const elapsed = state.clock.elapsedTime
    const easing = 1 - Math.exp(-3 * delta)
    cursor.set(pointer.current.x * 2.6, pointer.current.y * 1.8, 1.2)

    ORBITS.forEach((orbit, index) => {
      const mesh = meshes.current[index]
      if (!mesh) return

      const angle = elapsed * orbit.speed + orbit.phase
      orbitPoint.set(
        Math.cos(angle) * orbit.radius,
        orbit.height + Math.sin(angle * 2) * 0.25,
        Math.sin(angle) * orbit.radius * 0.6,
      )
      orbitPoint.lerp(cursor, 0.3)
      positions[index].lerp(orbitPoint, easing)
      mesh.position.copy(positions[index])
    })
  })

  return (
    <>
      {ORBITS.map((orbit, index) => (
        <mesh
          key={index}
          ref={(node) => {
            meshes.current[index] = node
          }}
          geometry={sphereGeometry}
          material={materials[index]}
          scale={orbit.size}
        />
      ))}
    </>
  )
}

function StarBurst({ origin, onComplete }: { origin: THREE.Vector3; onComplete: () => void }) {
  const stars = useRef<(THREE.Mesh | null)[]>([])
  const age = useRef(0)
  const finished = useRef(false)

  useFrame((_, delta) => {
    if (finished.current) return
    age.current += delta
    const progress = Math.min(age.current / BURST_DURATION_S, 1)
    const eased = 1 - Math.pow(1 - progress, 3)

    BURST_DIRECTIONS.forEach((direction, index) => {
      const star = stars.current[index]
      if (!star) return
      star.position.copy(origin).addScaledVector(direction, eased * (1.6 + (index % 4) * 0.5))
      star.scale.setScalar((1 - progress) * (0.12 + (index % 3) * 0.05) + 0.0001)
      star.rotation.z += delta * 6
    })

    if (progress >= 1) {
      finished.current = true
      onComplete()
    }
  })

  return (
    <group>
      {BURST_DIRECTIONS.map((_, index) => (
        <mesh
          key={index}
          ref={(node) => {
            stars.current[index] = node
          }}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color={index % 4 === 0 ? LIME : PALETTE[index % PALETTE.length]} toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}

// Placement of the spiral inside the canvas. The canvas covers the right 60% of
// the hero, so its left part sits under the name and its top-right corner
// holds the "Available for projects" badge.
const MAX_OFFSET_X = 0.9 // furthest the spiral moves right of centre (scene units)
const SPIRAL_WIDTH = 3.1 // width of the spiral at full size (scene units)
const NAME_SHARE = 0.4 // share of the canvas width that sits under the name
const NAME_OVERLAP = 0.5 // how far the spiral may still tuck behind the name
const BADGE_RESERVE_PX = 192 // badge (128) + page gutter (40) + breathing room
const MIN_SCALE = 0.72

/**
 * Moves the spiral and its spheres to the right, clear of the name. On
 * narrower desktops there is less room between the name and the badge, so the
 * spiral shrinks a little and stops short of the badge instead of covering it.
 */
function SceneOffset({ children }: { children: ReactNode }) {
  const viewportWidth = useThree((state) => state.viewport.width)
  const pixelWidth = useThree((state) => state.size.width)

  const badgeReserve = pixelWidth > 0 ? (BADGE_RESERVE_PX * viewportWidth) / pixelWidth : 0
  const freeWidth = viewportWidth * (1 - NAME_SHARE) - badgeReserve
  const scale = THREE.MathUtils.clamp((freeWidth + NAME_OVERLAP) / SPIRAL_WIDTH, MIN_SCALE, 1)
  const rightLimit = viewportWidth / 2 - badgeReserve
  const offsetX = THREE.MathUtils.clamp(rightLimit - (SPIRAL_WIDTH / 2) * scale, 0, MAX_OFFSET_X)

  return (
    <group position={[offsetX, 0, 0]} scale={scale}>
      {children}
    </group>
  )
}

type RibbonCanvasProps = {
  /** Stops rendering frames while the hero is scrolled out of view. */
  paused?: boolean
}

export default function RibbonCanvas({ paused = false }: RibbonCanvasProps) {
  const pointer = useRef<Pointer>({ x: 0, y: 0 })
  const scroll = useRef(0)
  const nextBurstId = useRef(0)
  const [bursts, setBursts] = useState<Burst[]>([])

  useEffect(() => {
    if (paused) return
    const handlePointerMove = (event: PointerEvent) => {
      pointer.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -((event.clientY / window.innerHeight) * 2 - 1),
      }
    }
    const handleScroll = () => {
      scroll.current = Math.min(window.scrollY / window.innerHeight, 1.5)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [paused])

  const addBurst = useCallback((origin: THREE.Vector3) => {
    const id = nextBurstId.current++
    setBursts((current) => [...current, { id, origin: origin.clone() }])
  }, [])

  const removeBurst = useCallback((id: number) => {
    setBursts((current) => current.filter((burst) => burst.id !== id))
  }, [])

  return (
    <div className="absolute inset-0">
      <Canvas
        frameloop={paused ? 'never' : 'always'}
        // Size the canvas from its layout box, not its on-screen box: the stage
        // scales up during the intro, and measuring mid-animation left the
        // canvas too small (and the spiral off-centre) until the next resize.
        resize={{ offsetSize: true }}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8.4], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Environment />
        <ambientLight intensity={0.6} />
        <pointLight position={[3, 2, 4]} color="#FF3DA5" intensity={30} />
        <pointLight position={[-3, -2, 2]} color="#7B2FF7" intensity={30} />

        <SceneOffset>
          <Ribbon pointer={pointer} scroll={scroll} onBurst={addBurst} />
          <FloatingSpheres pointer={pointer} />
        </SceneOffset>

        {bursts.map((burst) => (
          <StarBurst key={burst.id} origin={burst.origin} onComplete={() => removeBurst(burst.id)} />
        ))}
      </Canvas>
    </div>
  )
}
