import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function Candle({ position, blown, delay }: { position: [number, number, number]; blown: boolean; delay: number }) {
  const flameRef = useRef<THREE.Mesh>(null!)
  const [isBlown, setIsBlown] = useState(false)

  useEffect(() => {
    if (blown) {
      const timer = setTimeout(() => setIsBlown(true), delay)
      return () => clearTimeout(timer)
    }
  }, [blown, delay])

  useFrame((state) => {
    if (!flameRef.current || isBlown) return
    const t = state.clock.getElapsedTime()
    flameRef.current.scale.x = 0.8 + Math.sin(t * 8 + position[0]) * 0.2
    flameRef.current.scale.y = 1 + Math.sin(t * 6 + position[1]) * 0.15
    flameRef.current.position.y = 0.15 + Math.sin(t * 5) * 0.02
  })

  return (
    <group position={position}>
      {/* Candle stick */}
      <mesh>
        <cylinderGeometry args={[0.025, 0.025, 0.25, 8]} />
        <meshStandardMaterial color="#fff8dc" />
      </mesh>
      {/* Flame */}
      {!isBlown && (
        <mesh ref={flameRef} position={[0, 0.2, 0]}>
          <coneGeometry args={[0.04, 0.15, 8]} />
          <meshStandardMaterial
            color="#FFD700"
            emissive="#FF8C00"
            emissiveIntensity={2}
            transparent
            opacity={0.9}
          />
        </mesh>
      )}
      {/* Smoke after blown */}
      {isBlown && (
        <mesh position={[0, 0.25, 0]}>
          <sphereGeometry args={[0.03, 6, 6]} />
          <meshStandardMaterial color="#cccccc" transparent opacity={0.3} />
        </mesh>
      )}
    </group>
  )
}

function Cake3D({ blown }: { blown: boolean }) {
  const groupRef = useRef<THREE.Group>(null!)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.2
    }
  })

  // 22 candle positions arranged in a circle
  const candlePositions: [number, number, number][] = Array.from({ length: 22 }, (_, i) => {
    const angle = (i / 22) * Math.PI * 2
    const r = 0.55
    return [Math.cos(angle) * r, 0.38, Math.sin(angle) * r]
  })

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      {/* Bottom tier */}
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[1, 1, 0.35, 32]} />
        <meshStandardMaterial color="#FFB7C5" roughness={0.3} />
      </mesh>
      {/* Middle tier */}
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.75, 0.75, 0.3, 32]} />
        <meshStandardMaterial color="#BDE0FF" roughness={0.3} />
      </mesh>
      {/* Top tier */}
      <mesh position={[0, 0.48, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.25, 32]} />
        <meshStandardMaterial color="#FFCCD5" roughness={0.3} />
      </mesh>

      {/* Frosting blobs */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(a) * 0.8, 0.02, Math.sin(a) * 0.8]}>
            <sphereGeometry args={[0.12, 8, 8]} />
            <meshStandardMaterial color="white" roughness={0.1} />
          </mesh>
        )
      })}

      {/* Candles */}
      {candlePositions.map((pos, i) => (
        <Candle key={i} position={pos} blown={blown} delay={i * 100} />
      ))}

      {/* "22" text */}
      <Text
        position={[0, 0.65, 0.52]}
        fontSize={0.18}
        color="#C25E7A"
        font="https://fonts.gstatic.com/s/dancingscript/v25/If2cXTr6YS-zF4S-kcSWSVi_sxjsohD9F50Ruu7B1i0.woff2"
        anchorX="center"
        anchorY="middle"
      >
        22
      </Text>
    </group>
  )
}

type Props = { blown?: boolean }

export default function CakeScene({ blown = false }: Props) {
  return (
    <Canvas camera={{ position: [0, 1, 4], fov: 50 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.8} />
      <pointLight position={[3, 3, 3]} intensity={1.5} color="#FFB7C5" />
      <pointLight position={[-3, 2, -2]} intensity={0.8} color="#BDE0FF" />

      {/* Candle flames light */}
      {!blown && (
        <pointLight position={[0, 0.5, 0]} intensity={1} color="#FFD700" distance={3} />
      )}

      <Cake3D blown={blown} />

      <Sparkles count={30} scale={4} size={1.5} speed={0.3} color="#FFD700" opacity={0.5} />
    </Canvas>
  )
}
