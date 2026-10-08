'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * 柔邊發光粒子
 *
 * 星空與土星環共用：每顆粒子有自己的顏色、大小與閃爍相位，
 * 以距離做大小衰減，暗色模式用加法混色發光，淺色模式用一般混色呈現墨點。
 */

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uTwinkle;
  uniform float uOpacity;

  attribute vec3 aColor;
  attribute float aScale;
  attribute float aPhase;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float wave = 0.55 + 0.45 * sin(uTime * (0.6 + aPhase) + aPhase * 6.2831);
    float twinkle = mix(1.0, wave, uTwinkle);

    gl_PointSize = uSize * aScale * uPixelRatio * twinkle * (10.0 / -mvPosition.z);

    vColor = aColor;
    vAlpha = uOpacity * twinkle;
  }
`

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float distanceToCenter = length(gl_PointCoord - 0.5);
    float strength = smoothstep(0.5, 0.0, distanceToCenter);
    strength = pow(strength, 1.6);
    gl_FragColor = vec4(vColor, strength * vAlpha);
  }
`

export interface GlowPointsData {
  positions: Float32Array
  colors: Float32Array
  scales: Float32Array
  phases: Float32Array
}

interface GlowPointsProps {
  data: GlowPointsData
  size: number
  opacity: number
  /** 0 = 不閃爍，1 = 完整閃爍 */
  twinkle: number
  additive: boolean
  animate: boolean
}

export function GlowPoints({
  data,
  size,
  opacity,
  twinkle,
  additive,
  animate,
}: GlowPointsProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: size },
      uPixelRatio: { value: 1 },
      uTwinkle: { value: twinkle },
      uOpacity: { value: opacity },
    }),
    [size, twinkle, opacity]
  )

  useFrame((state) => {
    const material = materialRef.current
    if (!material) return
    material.uniforms.uPixelRatio.value = state.gl.getPixelRatio()
    if (animate) {
      material.uniforms.uTime.value = state.clock.elapsedTime
    }
  })

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[data.positions, 3]}
        />
        <bufferAttribute attach="attributes-aColor" args={[data.colors, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[data.scales, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[data.phases, 1]} />
      </bufferGeometry>
      {/* 參數改變時以 key 重建材質，避免 three.js 沿用舊的 uniforms 參照 */}
      <shaderMaterial
        key={`${additive}-${size}-${opacity}-${twinkle}`}
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={additive ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  )
}
