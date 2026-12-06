'use client'

import { useMemo, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, PerformanceMonitor } from '@react-three/drei'
import {
  Bloom,
  EffectComposer,
  Noise,
  Vignette,
} from '@react-three/postprocessing'
import type { MotionValue } from 'framer-motion'
import * as THREE from 'three'
import { StarField } from './star-field'
import { Galaxy } from './galaxy'
import { Nebula } from './nebula'
import { MercuryOrbit } from './mercury-orbit'
import { Saturn } from './saturn'

/** 與全站玄色底一致 */
const DARK_BACKGROUND = '#020618'
/** 與全站青瓷淡綠底一致（不再是米色羊皮紙） */
const LIGHT_BACKGROUND = '#e7f7ef'

/** 盤面傾斜：從斜上方看星系，旋臂才看得出螺旋 */
const GALAXY_ROTATION: [number, number, number] = [0.62, 0, 0.28]

interface SceneLayout {
  galaxy: [number, number, number]
  saturn: [number, number, number]
  saturnScale: number
  cameraZ: number
}

/** 星系核心放在標題上方；土星在桌面版左上、手機版右上 */
function getSceneLayout(isMobile: boolean): SceneLayout {
  if (isMobile) {
    return {
      galaxy: [0, 2.4, -6],
      saturn: [2.6, 6.4, -10],
      saturnScale: 0.6,
      cameraZ: 16.5,
    }
  }

  return {
    galaxy: [0, 2.1, -3],
    saturn: [-9.6, 3.2, -8],
    saturnScale: 1.05,
    cameraZ: 12,
  }
}

interface CameraRigProps {
  progress: MotionValue<number>
  animate: boolean
  layout: SceneLayout
}

/** 相機：進場由遠推近、滑鼠視差，捲動時飛進星系核心 */
function CameraRig({ progress, animate, layout }: CameraRigProps) {
  useFrame((state, delta) => {
    const camera = state.camera
    const baseZ = layout.cameraZ
    const [, coreY, coreZ] = layout.galaxy

    if (!animate) {
      camera.position.set(0, 0, baseZ)
      camera.lookAt(0, 0, 0)
      return
    }

    const scroll = progress.get()
    const targetX = state.pointer.x * 0.9
    const targetY = state.pointer.y * 0.5 + scroll * coreY
    // 終點停在核心前方一點，穿過外圍旋臂但不撞進核球
    const targetZ = baseZ - scroll * (baseZ - (coreZ + 2.2))

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 2.5, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 2.5, delta)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 2.2, delta)
    camera.lookAt(0, scroll * coreY, coreZ * scroll)
    // 穿越時微微側滾，增加航行感
    camera.rotateZ(scroll * 0.35)
  })

  return null
}

/** 星系核心的柔光（深色模式） */
function CoreGlow({ position }: { position: [number, number, number] }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 256
    const context = canvas.getContext('2d')
    if (context) {
      const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128)
      gradient.addColorStop(0, 'rgba(255, 240, 210, 1)')
      gradient.addColorStop(0.18, 'rgba(255, 200, 130, 0.55)')
      gradient.addColorStop(0.45, 'rgba(111, 196, 191, 0.1)')
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
      context.fillStyle = gradient
      context.fillRect(0, 0, 256, 256)
    }
    return new THREE.CanvasTexture(canvas)
  }, [])

  return (
    <sprite position={position} scale={[7, 7, 1]}>
      <spriteMaterial
        map={texture}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.75}
      />
    </sprite>
  )
}

interface SceneContentProps {
  isDark: boolean
  animate: boolean
  progress: MotionValue<number>
}

function SceneContent({ isDark, animate, progress }: SceneContentProps) {
  const isMobile = useThree((state) => state.size.width < 768)
  const layout = getSceneLayout(isMobile)

  return (
    <>
      <color
        attach="background"
        args={[isDark ? DARK_BACKGROUND : LIGHT_BACKGROUND]}
      />
      <ambientLight intensity={isDark ? 0.15 : 0.75} />
      {/* 主光源來自星系核心方向 */}
      <directionalLight
        position={[6, 5, 4]}
        intensity={isDark ? 2.4 : 1.8}
        color="#fff1d6"
      />

      {/* 程式產生的環境光，提供金屬反射（不需下載 HDR 檔） */}
      <Environment resolution={256}>
        <Lightformer
          form="ring"
          intensity={2.5}
          color="#fff3d6"
          scale={10}
          position={[0, 6, -8]}
        />
        <Lightformer
          intensity={2}
          color="#ffd9a0"
          position={[-6, 1, 2]}
          rotation-y={Math.PI / 2}
          scale={[12, 3, 1]}
        />
        <Lightformer
          intensity={1.4}
          color="#9fd8d0"
          position={[6, -1, 2]}
          rotation-y={-Math.PI / 2}
          scale={[12, 3, 1]}
        />
        <Lightformer
          intensity={1}
          color="#ffffff"
          position={[0, -6, 4]}
          rotation-x={Math.PI / 2}
          scale={[10, 10, 1]}
        />
      </Environment>

      <CameraRig progress={progress} animate={animate} layout={layout} />

      <StarField isDark={isDark} isMobile={isMobile} animate={animate} />
      <Nebula isDark={isDark} animate={animate} />

      <Galaxy
        isDark={isDark}
        isMobile={isMobile}
        animate={animate}
        progress={progress}
        position={layout.galaxy}
        rotation={GALAXY_ROTATION}
      />
      {isDark && <CoreGlow position={layout.galaxy} />}

      <group position={layout.galaxy}>
        <MercuryOrbit isDark={isDark} animate={animate} radius={isMobile ? 3.4 : 4.6} />
      </group>

      <Saturn
        isDark={isDark}
        isMobile={isMobile}
        animate={animate}
        position={layout.saturn}
        scale={layout.saturnScale}
      />

      <EffectComposer multisampling={4}>
        <Bloom
          intensity={isDark ? 0.8 : 0.2}
          luminanceThreshold={isDark ? 0.55 : 0.9}
          luminanceSmoothing={0.3}
          mipmapBlur
        />
        <Vignette offset={0.3} darkness={isDark ? 0.75 : 0.35} />
        <Noise premultiply opacity={isDark ? 0.35 : 0.25} />
      </EffectComposer>
    </>
  )
}

interface Scene3DProps {
  isDark: boolean
  /** Hero 不在視窗內時停止渲染以節省效能 */
  active: boolean
  /** 使用者偏好減少動態效果時為 false */
  animate: boolean
  progress: MotionValue<number>
}

export default function Scene3D({
  isDark,
  active,
  animate,
  progress,
}: Scene3DProps) {
  const [dpr, setDpr] = useState(1.5)

  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 22], fov: 42, near: 0.1, far: 200 }}
      dpr={dpr}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
    >
      {/* 低階 GPU 幀率不足時降低解析度 */}
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <SceneContent isDark={isDark} animate={animate} progress={progress} />
    </Canvas>
  )
}
