'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const ORBIT_TILT: [number, number, number] = [
  THREE.MathUtils.degToRad(72),
  0,
  THREE.MathUtils.degToRad(-14),
]

/**
 * 繞行星系核心的水星
 *
 * 水星的「水」對應水銀（quicksilver），以高反射的液態金屬材質呈現，
 * 並畫出淡金色的軌道線。
 */
interface MercuryOrbitProps {
  isDark: boolean
  animate: boolean
  /** 軌道半徑（場景單位） */
  radius: number
}

export function MercuryOrbit({ isDark, animate, radius }: MercuryOrbitProps) {
  const planetRef = useRef<THREE.Group>(null)
  const angle = useRef(Math.PI * 0.35)

  const orbitPositions = useMemo(() => {
    const points = new Float32Array(256 * 3)
    for (let i = 0; i < 256; i++) {
      const theta = (i / 256) * Math.PI * 2
      points[i * 3] = Math.cos(theta) * radius
      points[i * 3 + 1] = Math.sin(theta) * radius
      points[i * 3 + 2] = 0
    }
    return points
  }, [radius])

  useFrame((_, delta) => {
    const planet = planetRef.current
    if (!planet) return
    if (animate) angle.current += delta * 0.32
    planet.position.set(
      Math.cos(angle.current) * radius,
      Math.sin(angle.current) * radius,
      0
    )
    planet.rotation.y += delta * 0.8
  })

  return (
    <group rotation={ORBIT_TILT}>
      <lineLoop>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[orbitPositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={isDark ? '#e2c27a' : '#7a5a22'}
          transparent
          opacity={isDark ? 0.35 : 0.45}
        />
      </lineLoop>

      <group ref={planetRef}>
        <mesh>
          <sphereGeometry args={[0.22, 48, 48]} />
          <meshStandardMaterial
            color={isDark ? '#e9eef5' : '#d5d9df'}
            metalness={1}
            roughness={0.3}
            envMapIntensity={isDark ? 1.4 : 1.8}
          />
        </mesh>
      </group>
    </group>
  )
}
