'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { GlowPoints } from './glow-points'
import type { GlowPointsData } from './glow-points'
import { createRandom } from '@/lib/random'

type Rgb = [number, number, number]

/** 暗色：白星為主，夾雜暖黃與冷藍；淺色：玄墨星點為主，少量青綠與土黃 */
const DARK_PALETTE: Rgb[] = [
  [1, 1, 1],
  [1, 1, 1],
  [1, 0.92, 0.74],
  [0.76, 0.85, 1],
]
const LIGHT_PALETTE: Rgb[] = [
  [0.09, 0.12, 0.2],
  [0.09, 0.12, 0.2],
  [0.18, 0.35, 0.34],
  [0.48, 0.36, 0.16],
]

function buildStarData(count: number, isDark: boolean): GlowPointsData {
  const random = createRandom(20190308)
  const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE

  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const scales = new Float32Array(count)
  const phases = new Float32Array(count)

  for (let i = 0; i < count; i++) {
    // 均勻分佈在半徑 25~60 的球殼上，並把相機後方的星星翻到前方
    const u = random() * 2 - 1
    const theta = random() * Math.PI * 2
    const radius = 25 + random() * 35
    const ring = Math.sqrt(1 - u * u)
    const z = radius * ring * Math.sin(theta)

    positions[i * 3] = radius * ring * Math.cos(theta)
    positions[i * 3 + 1] = radius * u
    positions[i * 3 + 2] = z > 8 ? -z : z

    const color = palette[Math.floor(random() * palette.length)]
    colors[i * 3] = color[0]
    colors[i * 3 + 1] = color[1]
    colors[i * 3 + 2] = color[2]

    // 大部分是小星點，少數是明亮的大星
    scales[i] = Math.pow(random(), 3) * 2.2 + 0.35
    phases[i] = random()
  }

  return { positions, colors, scales, phases }
}

/** 流星尾巴的漸層貼圖 */
function createStreakTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 8
  const context = canvas.getContext('2d')
  if (context) {
    const gradient = context.createLinearGradient(0, 0, 256, 0)
    gradient.addColorStop(0, 'rgba(255, 240, 210, 0)')
    gradient.addColorStop(0.85, 'rgba(255, 240, 210, 0.6)')
    gradient.addColorStop(1, 'rgba(255, 255, 255, 1)')
    context.fillStyle = gradient
    context.fillRect(0, 0, 256, 8)
  }
  return new THREE.CanvasTexture(canvas)
}

/** 流星：隨機時間劃過天際上方 */
function ShootingStar({ initialDelay }: { initialDelay: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const flight = useRef({
    active: false,
    wait: initialDelay,
    life: 0,
    velocityX: 0,
    velocityY: 0,
  })
  const texture = useMemo(() => createStreakTexture(), [])

  useFrame((_, delta) => {
    const mesh = meshRef.current
    if (!mesh) return
    const material = mesh.material as THREE.MeshBasicMaterial
    const current = flight.current

    if (!current.active) {
      current.wait -= delta
      mesh.visible = false
      if (current.wait > 0) return

      // 發射：從右上方往左下劃過
      current.active = true
      current.life = 0
      current.velocityX = -(10 + Math.random() * 6)
      current.velocityY = -(3.5 + Math.random() * 3)
      mesh.position.set(-2 + Math.random() * 16, 5 + Math.random() * 4, -12)
      mesh.rotation.z = Math.atan2(current.velocityY, current.velocityX)
    }

    current.life += delta
    mesh.visible = true
    mesh.position.x += current.velocityX * delta
    mesh.position.y += current.velocityY * delta
    material.opacity = Math.sin(Math.min(current.life / 1.1, 1) * Math.PI)

    if (current.life > 1.1) {
      current.active = false
      current.wait = 4 + Math.random() * 8
    }
  })

  return (
    <mesh ref={meshRef} visible={false}>
      <planeGeometry args={[3.2, 0.035]} />
      <meshBasicMaterial
        map={texture}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  )
}

interface StarFieldProps {
  isDark: boolean
  isMobile: boolean
  animate: boolean
}

export function StarField({ isDark, isMobile, animate }: StarFieldProps) {
  const data = useMemo(
    () => buildStarData(isMobile ? 900 : 1800, isDark),
    [isMobile, isDark]
  )

  return (
    <>
      <GlowPoints
        data={data}
        size={6}
        opacity={isDark ? 1 : 0.5}
        twinkle={0.8}
        additive={isDark}
        animate={animate}
      />
      {isDark && animate && (
        <>
          <ShootingStar initialDelay={2.5} />
          <ShootingStar initialDelay={7} />
        </>
      )}
    </>
  )
}
