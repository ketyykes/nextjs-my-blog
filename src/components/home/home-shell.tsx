'use client'

import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { MotionConfig, useReducedMotion } from 'framer-motion'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/**
 * 首頁外殼
 *
 * - Lenis 慣性平滑捲動（只在首頁啟用，文章頁維持原生捲動）
 * - 使用者偏好減少動態效果時，停用平滑捲動與 framer-motion 的位移動畫
 */
export function HomeShell({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return

    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.09,
      // 搜尋對話框內的清單保留原生捲動
      prevent: (node) => node.closest('[role="dialog"]') !== null,
    })

    return () => lenis.destroy()
  }, [reduceMotion])

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
