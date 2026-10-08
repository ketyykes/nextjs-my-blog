'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

/** 分形雜訊（fbm）產生雲氣，再以橢圓遮罩讓邊緣自然淡出 */
const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;
  uniform float uOpacity;
  uniform vec3 uColor;
  uniform vec3 uAccent;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p);
      p = p * 2.03 + vec2(17.0, 9.0);
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 centered = vUv - 0.5;
    float mask = smoothstep(0.5, 0.05, length(centered * vec2(1.0, 1.4)));

    vec2 p = vUv * 3.0 + uSeed;
    // 以一層雜訊扭曲另一層，雲氣才會有捲曲的流動感
    vec2 warp = vec2(fbm(p + uTime * 0.012), fbm(p - uTime * 0.01 + 4.0));
    float cloud = fbm(p + warp * 1.6);
    cloud = smoothstep(0.38, 0.9, cloud);

    vec3 color = mix(uColor, uAccent, smoothstep(0.3, 0.9, warp.x));
    gl_FragColor = vec4(color, cloud * mask * uOpacity);
  }
`

interface NebulaCloud {
  position: [number, number, number]
  scale: [number, number, number]
  rotation: number
  seed: number
  color: string
  accent: string
}

const DARK_CLOUDS: NebulaCloud[] = [
  { position: [-7, 4, -24], scale: [34, 22, 1], rotation: 0.3, seed: 1.7, color: '#3b2a8a', accent: '#b0428f' },
  { position: [9, -1, -28], scale: [38, 24, 1], rotation: -0.4, seed: 7.3, color: '#123a6b', accent: '#2a8fa0' },
  { position: [0, 6, -18], scale: [26, 14, 1], rotation: 0.1, seed: 4.1, color: '#5a3a1a', accent: '#c48a3a' },
]

/** 淺色模式：羊皮紙上的淡淡水墨暈染 */
const LIGHT_CLOUDS: NebulaCloud[] = [
  { position: [-7, 4, -24], scale: [34, 22, 1], rotation: 0.3, seed: 1.7, color: '#8a6a3a', accent: '#6a4a6a' },
  { position: [9, -1, -28], scale: [38, 24, 1], rotation: -0.4, seed: 7.3, color: '#5a6a8a', accent: '#8a7a5a' },
]

interface NebulaProps {
  isDark: boolean
  animate: boolean
}

function Cloud({
  cloud,
  isDark,
  animate,
}: {
  cloud: NebulaCloud
  isDark: boolean
  animate: boolean
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSeed: { value: cloud.seed },
      uOpacity: { value: isDark ? 0.55 : 0.16 },
      uColor: { value: new THREE.Color(cloud.color) },
      uAccent: { value: new THREE.Color(cloud.accent) },
    }),
    [cloud, isDark]
  )

  useFrame((state) => {
    if (!animate || !materialRef.current) return
    materialRef.current.uniforms.uTime.value = state.clock.elapsedTime
  })

  return (
    <mesh
      position={cloud.position}
      scale={cloud.scale}
      rotation={[0, 0, cloud.rotation]}
    >
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        key={`${isDark}`}
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </mesh>
  )
}

/** 星系後方的星雲 */
export function Nebula({ isDark, animate }: NebulaProps) {
  const clouds = isDark ? DARK_CLOUDS : LIGHT_CLOUDS

  return (
    <group>
      {clouds.map((cloud) => (
        <Cloud key={cloud.seed} cloud={cloud} isDark={isDark} animate={animate} />
      ))}
    </group>
  )
}
