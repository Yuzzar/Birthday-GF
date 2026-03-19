import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles, Float } from '@react-three/drei'
import * as THREE from 'three'

function Butterfly({ position, color, speed = 1 }: { position: [number, number, number]; color: string; speed?: number }) {
  const groupRef = useRef<THREE.Group>(null!)
  const wingLRef = useRef<THREE.Mesh>(null!)
  const wingRRef = useRef<THREE.Mesh>(null!)

  const wingShape = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(0, 0)
    shape.bezierCurveTo(0.5, 0.8, 1.2, 0.6, 1.0, 0)
    shape.bezierCurveTo(1.0, -0.5, 0.4, -0.6, 0, 0)
    const geometry = new THREE.ShapeGeometry(shape)
    return geometry
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()

    if (groupRef.current) {
      groupRef.current.position.x = position[0] + Math.sin(t * speed * 0.5) * 1.5
      groupRef.current.position.y = position[1] + Math.sin(t * speed * 0.7 + 1) * 0.8
      groupRef.current.position.z = position[2] + Math.cos(t * speed * 0.4) * 1.0
      groupRef.current.rotation.y = Math.sin(t * speed * 0.3) * 0.3
    }

    const wingAngle = Math.sin(t * speed * 6) * 0.8
    if (wingLRef.current) wingLRef.current.rotation.y = wingAngle
    if (wingRRef.current) wingRRef.current.rotation.y = -wingAngle
  })

  const mat = new THREE.MeshStandardMaterial({
    color,
    side: THREE.DoubleSide,
    transparent: false,
    opacity: 1.0,
    emissive: color,
    emissiveIntensity: 0.5,
  })

  return (
    <group ref={groupRef} position={position}>
      <mesh ref={wingLRef} geometry={wingShape} material={mat} scale={[0.6, 0.6, 0.6]} />
      <mesh
        ref={wingRRef}
        geometry={wingShape}
        material={mat}
        scale={[-0.6, 0.6, 0.6]}
      />
      {/* Body */}
      <mesh position={[0, 0, 0]}>
        <capsuleGeometry args={[0.04, 0.3, 4, 8]} />
        <meshStandardMaterial color="#5a2d45" />
      </mesh>
    </group>
  )
}

function FlowerPetal({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null!)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.3
      meshRef.current.rotation.z = Math.sin(t * 0.5 + position[0]) * 0.1
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position}>
        <torusGeometry args={[0.4, 0.15, 8, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} />
      </mesh>
    </Float>
  )
}

const BUTTERFLY_CONFIG = [
  { pos: [0, 1, 0] as [number, number, number],   color: '#FF4D86', speed: 1.0 },
  { pos: [-2, 0.5, -1] as [number, number, number], color: '#4D9FFF', speed: 1.3 },
  { pos: [2, 1.5, 0.5] as [number, number, number], color: '#FF6BA8', speed: 0.8 },
  { pos: [-1, -0.5, 1] as [number, number, number], color: '#6BBFFF', speed: 1.1 },
  { pos: [1.5, 0, -0.5] as [number, number, number], color: '#FF3370', speed: 0.9 },
]

const FLOWER_CONFIG = [
  { pos: [-3, -1.5, -2] as [number, number, number], color: '#FFB7C5' },
  { pos: [3, -1, -2] as [number, number, number],    color: '#BDE0FF' },
  { pos: [0, -2, -1] as [number, number, number],    color: '#FFCCD5' },
]

export default function ButterflyScene({ height = '100vh' }: { height?: string }) {
  return (
    <div style={{ width: '100%', height }} className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 1, 6], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.8} color="#fff0f5" />
        <pointLight position={[5, 5, 5]} intensity={1.2} color="#FFB7C5" />
        <pointLight position={[-5, -5, 3]} intensity={0.8} color="#BDE0FF" />

        {BUTTERFLY_CONFIG.map((b, i) => (
          <Butterfly key={i} position={b.pos} color={b.color} speed={b.speed} />
        ))}

        {FLOWER_CONFIG.map((f, i) => (
          <FlowerPetal key={i} position={f.pos} color={f.color} />
        ))}

        <Sparkles
          count={80}
          scale={8}
          size={2}
          speed={0.4}
          color="#FFB7C5"
          opacity={0.6}
        />
        <Sparkles
          count={60}
          scale={8}
          size={1.5}
          speed={0.3}
          color="#BDE0FF"
          opacity={0.5}
        />

      </Canvas>
    </div>
  )
}
