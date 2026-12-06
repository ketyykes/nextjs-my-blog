'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { MotionValue } from 'framer-motion'
import * as THREE from 'three'
import { createRandom } from '@/lib/random'

/** 星系半徑（場景單位） */
export const GALAXY_RADIUS = 9

const ARM_COUNT = 4
/** 旋臂捲曲程度：越大繞得越多圈 */
const ARM_SPIN = 1.05
/** 粒子偏離旋臂的程度 */
const ARM_SCATTER = 0.42

interface GalaxyPalette {
  core: string
  inner: string
  outer: string
  dust: string
}

/** 深色：暖黃核心、OIII 青綠外圍、Hα 赤色塵帶的發光星系 */
const DARK_PALETTE: GalaxyPalette = {
  core: '#fff1d0',
  inner: '#ffc27a',
  outer: '#6fc4bf',
  dust: '#b8343c',
}

/** 淺色：青瓷底上的玄墨點描版畫，黃只留給核心、赤只點在少數塵帶 */
const LIGHT_PALETTE: GalaxyPalette = {
  core: '#9a6a1c',
  inner: '#1c2540',
  outer: '#2f6a66',
  dust: '#a3213a',
}

interface GalaxyData {
  positions: Float32Array
  colors: Float32Array
  scales: Float32Array
}

/**
 * 以旋臂模型產生星系粒子
 *
 * 半徑取冪次分布讓中心密集；每顆粒子依所在旋臂與半徑決定角度，
 * 再加上與半徑成正比的散佈，形成外圍逐漸鬆散的旋臂。
 * 另外加一團高斯分布的核球（bulge）。
 */
function buildGalaxyData(
  armParticles: number,
  bulgeParticles: number,
  palette: GalaxyPalette
): GalaxyData {
  const random = createRandom(20240407)
  const total = armParticles + bulgeParticles
  const positions = new Float32Array(total * 3)
  const colors = new Float32Array(total * 3)
  const scales = new Float32Array(total)

  const core = new THREE.Color(palette.core)
  const inner = new THREE.Color(palette.inner)
  const outer = new THREE.Color(palette.outer)
  const dust = new THREE.Color(palette.dust)
  const color = new THREE.Color()

  const scatter = () => Math.pow(random(), 3) * (random() < 0.5 ? 1 : -1)

  for (let i = 0; i < armParticles; i++) {
    const radius = Math.pow(random(), 1.5) * GALAXY_RADIUS
    const ratio = radius / GALAXY_RADIUS
    const armAngle = ((i % ARM_COUNT) / ARM_COUNT) * Math.PI * 2
    const spinAngle = radius * ARM_SPIN
    const spread = ARM_SCATTER * (0.4 + radius)

    positions[i * 3] = Math.cos(armAngle + spinAngle) * radius + scatter() * spread
    // 盤面很薄，越外圍越扁
    positions[i * 3 + 1] = scatter() * spread * 0.22 * (1 - ratio * 0.6)
    positions[i * 3 + 2] = Math.sin(armAngle + spinAngle) * radius + scatter() * spread

    color.copy(inner).lerp(outer, Math.min(1, ratio * 1.25))
    // 少數粒子染成星雲色，製造旋臂上的發光區
    if (random() < 0.08) color.lerp(dust, 0.7)
    colors[i * 3] = color.r
    colors[i * 3 + 1] = color.g
    colors[i * 3 + 2] = color.b

    scales[i] = 0.35 + Math.pow(random(), 4) * 1.6
  }

  for (let j = 0; j < bulgeParticles; j++) {
    const i = armParticles + j
    // Box-Muller 近似：三個亂數平均得到接近常態的分布
    const gaussian = () => (random() + random() + random() - 1.5) * 1.1
    positions[i * 3] = gaussian()
    positions[i * 3 + 1] = gaussian() * 0.45
    positions[i * 3 + 2] = gaussian()

    color.copy(core).lerp(inner, random() * 0.5)
    colors[i * 3] = color.r
    colors[i * 3 + 1] = color.g
    colors[i * 3 + 2] = color.b

    scales[i] = 0.4 + random() * 0.9
  }

  return { positions, colors, scales }
}

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;

  attribute vec3 aColor;
  attribute float aScale;

  varying vec3 vColor;

  void main() {
    // 差速旋轉：內圈轉得比外圈快，但差距很小，避免旋臂很快被捲糊
    float distanceToCenter = length(position.xz);
    float angle = atan(position.x, position.z);
    angle += uTime * (0.035 + 0.025 / (distanceToCenter + 1.0));

    vec3 rotated = vec3(
      sin(angle) * distanceToCenter,
      position.y,
      cos(angle) * distanceToCenter
    );

    vec4 mvPosition = modelViewMatrix * vec4(rotated, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = uSize * aScale * uPixelRatio * (10.0 / -mvPosition.z);
    // 太靠近相機（捲動穿越時）避免粒子變成巨大色塊
    gl_PointSize = min(gl_PointSize, 48.0 * uPixelRatio);

    vColor = aColor;
  }
`

const fragmentShader = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;

  void main() {
    float distanceToCenter = length(gl_PointCoord - 0.5);
    float strength = pow(smoothstep(0.5, 0.0, distanceToCenter), 2.2);
    gl_FragColor = vec4(vColor, strength * uOpacity);
  }
`

interface GalaxyProps {
  isDark: boolean
  isMobile: boolean
  animate: boolean
  progress: MotionValue<number>
  position: [number, number, number]
  rotation: [number, number, number]
}

/**
 * 螺旋星系
 *
 * 粒子位置在 CPU 端只產生一次，旋轉在頂點著色器裡依時間計算，
 * 捲動時加快自轉，營造「被吸進星系」的感覺。
 */
export function Galaxy({
  isDark,
  isMobile,
  animate,
  progress,
  position,
  rotation,
}: GalaxyProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null)
  const elapsed = useRef(0)

  const data = useMemo(() => {
    const armParticles = isMobile ? 26000 : 64000
    const bulgeParticles = isMobile ? 4000 : 9000
    return buildGalaxyData(
      armParticles,
      bulgeParticles,
      isDark ? DARK_PALETTE : LIGHT_PALETTE
    )
  }, [isDark, isMobile])

  const size = isDark ? 3.2 : 3.6
  const opacity = isDark ? 0.85 : 0.9

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: size },
      uPixelRatio: { value: 1 },
      uOpacity: { value: opacity },
    }),
    [size, opacity]
  )

  useFrame((state, delta) => {
    const material = materialRef.current
    if (!material) return
    material.uniforms.uPixelRatio.value = state.gl.getPixelRatio()
    if (animate) {
      // 捲動越深自轉越快
      elapsed.current += delta * (1 + progress.get() * 5)
      material.uniforms.uTime.value = elapsed.current
    }
  })

  return (
    <points position={position} rotation={rotation}>
      <bufferGeometry key={`${isDark}-${isMobile}`}>
        <bufferAttribute
          attach="attributes-position"
          args={[data.positions, 3]}
        />
        <bufferAttribute attach="attributes-aColor" args={[data.colors, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[data.scales, 1]} />
      </bufferGeometry>
      {/* 參數改變時以 key 重建材質，避免 three.js 沿用舊的 uniforms 參照 */}
      <shaderMaterial
        key={`${isDark}-${size}-${opacity}`}
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  )
}
