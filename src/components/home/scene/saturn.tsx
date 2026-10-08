'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { GlowPoints } from './glow-points'
import type { GlowPointsData } from './glow-points'
import { createRandom } from '@/lib/random'

const SATURN_RADIUS = 1.7
const SATURN_TILT = THREE.MathUtils.degToRad(26.7)

/** 依真實比例分佈的 C、B、A 三道環，中間留出卡西尼縫 */
const RING_BANDS = [
  { inner: 1.24, outer: 1.52, weight: 0.14, brightness: 0.45 },
  { inner: 1.53, outer: 1.95, weight: 0.56, brightness: 1 },
  { inner: 2.03, outer: 2.27, weight: 0.3, brightness: 0.72 },
]

type Rgb = [number, number, number]

const DARK_RING_PALETTE: Rgb[] = [
  [0.95, 0.86, 0.66],
  [0.86, 0.73, 0.5],
  [1, 0.94, 0.8],
]
const LIGHT_RING_PALETTE: Rgb[] = [
  [0.36, 0.25, 0.11],
  [0.46, 0.34, 0.17],
  [0.28, 0.2, 0.09],
]
const PARCHMENT: Rgb = [0.95, 0.92, 0.84]

function pickBand(value: number) {
  let accumulated = 0
  for (const band of RING_BANDS) {
    accumulated += band.weight
    if (value <= accumulated) return band
  }
  return RING_BANDS[RING_BANDS.length - 1]
}

function buildRingData(count: number, isDark: boolean): GlowPointsData {
  const random = createRandom(1610)
  const palette = isDark ? DARK_RING_PALETTE : LIGHT_RING_PALETTE

  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const scales = new Float32Array(count)
  const phases = new Float32Array(count)

  for (let i = 0; i < count; i++) {
    const band = pickBand(random())
    const radius =
      SATURN_RADIUS * (band.inner + random() * (band.outer - band.inner))
    const angle = random() * Math.PI * 2

    positions[i * 3] = Math.cos(angle) * radius
    positions[i * 3 + 1] = (random() - 0.5) * 0.03
    positions[i * 3 + 2] = Math.sin(angle) * radius

    const base = palette[Math.floor(random() * palette.length)]
    const brightness = band.brightness * (0.7 + random() * 0.3)

    for (let channel = 0; channel < 3; channel++) {
      if (isDark) {
        colors[i * 3 + channel] = base[channel] * brightness
      } else {
        // 淺色模式：越暗淡的環越接近紙色
        colors[i * 3 + channel] =
          PARCHMENT[channel] + (base[channel] - PARCHMENT[channel]) * brightness
      }
    }

    scales[i] = 0.5 + random() * 0.9
    phases[i] = random()
  }

  return { positions, colors, scales, phases }
}

/** 土星表面的帶狀紋理：低對比的柔和漸層帶，再疊上細緻的雲紋 */
function createBandTexture(isDark: boolean) {
  const random = createRandom(1655)
  const canvas = document.createElement('canvas')
  canvas.width = 4
  canvas.height = 512
  const context = canvas.getContext('2d')

  const tones = isDark
    ? ['#e6d3a6', '#dcc596', '#cfb282', '#e9dab5', '#d6bb8a', '#c4a474']
    : ['#dccaa2', '#d2bc90', '#c8ad80', '#e2d3b2', '#cdb486', '#bfa276']

  if (context) {
    const gradient = context.createLinearGradient(0, 0, 0, 512)
    let stop = 0
    while (stop < 1) {
      gradient.addColorStop(stop, tones[Math.floor(random() * tones.length)])
      stop += 0.03 + random() * 0.07
    }
    gradient.addColorStop(1, tones[0])
    context.fillStyle = gradient
    context.fillRect(0, 0, 4, 512)

    for (let y = 0; y < 512; y += 2) {
      context.fillStyle = `rgba(90, 64, 30, ${random() * 0.07})`
      context.fillRect(0, y, 4, 1)
    }
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

const atmosphereVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDirection;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDirection = normalize(-mvPosition.xyz);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const atmosphereFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  varying vec3 vNormal;
  varying vec3 vViewDirection;

  void main() {
    float fresnel = pow(1.0 - abs(dot(vNormal, vViewDirection)), 3.0);
    gl_FragColor = vec4(uColor, fresnel * 0.9);
  }
`

interface SaturnProps {
  isDark: boolean
  isMobile: boolean
  animate: boolean
  position: [number, number, number]
  scale?: number
}

export function Saturn({
  isDark,
  isMobile,
  animate,
  position,
  scale = 1,
}: SaturnProps) {
  const sphereRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Group>(null)

  const ringData = useMemo(
    () => buildRingData(isMobile ? 6000 : 14000, isDark),
    [isMobile, isDark]
  )
  const bandTexture = useMemo(() => createBandTexture(isDark), [isDark])
  const atmosphereUniforms = useMemo(
    () => ({ uColor: { value: new THREE.Color('#ffd9a0') } }),
    []
  )

  useFrame((_, delta) => {
    if (!animate) return
    if (sphereRef.current) sphereRef.current.rotation.y += delta * 0.05
    if (ringRef.current) ringRef.current.rotation.y += delta * 0.025
  })

  return (
    <group
      position={position}
      rotation={[0.38, 0.2, SATURN_TILT]}
      scale={scale}
    >
      <mesh ref={sphereRef}>
        <sphereGeometry args={[SATURN_RADIUS, 64, 64]} />
        {/* 降低環境反射，保留太陽光造成的明暗交界 */}
        <meshStandardMaterial
          map={bandTexture}
          roughness={0.9}
          envMapIntensity={0.3}
        />
      </mesh>

      {/* 大氣邊緣光（暗色模式） */}
      {isDark && (
        <mesh scale={1.04}>
          <sphereGeometry args={[SATURN_RADIUS, 48, 48]} />
          <shaderMaterial
            uniforms={atmosphereUniforms}
            vertexShader={atmosphereVertexShader}
            fragmentShader={atmosphereFragmentShader}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      )}

      <group ref={ringRef}>
        <GlowPoints
          data={ringData}
          size={isDark ? 3.2 : 5}
          opacity={isDark ? 0.9 : 1}
          twinkle={0.15}
          additive={isDark}
          animate={animate}
        />
      </group>
    </group>
  )
}
