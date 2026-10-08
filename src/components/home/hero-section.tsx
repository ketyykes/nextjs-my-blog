'use client'

import { useRef } from 'react'
import dynamic from 'next/dynamic'
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { useTheme } from 'next-themes'
import { CelestialIcon } from '@/components/icons'
import type { CelestialIconName } from '@/components/icons'
import { GalaxyFallback } from './galaxy-fallback'
import { CelestialGrid } from './celestial-grid'
import { ScrambleTitle } from './scramble-title'
import { WeekdayBadge } from './weekday-badge'
import { useIsClient } from './use-is-client'
import { useHardwareWebGL } from './use-hardware-webgl'

const Scene3D = dynamic(() => import('./scene/scene-3d'), { ssr: false })

const EASE_OUT = [0.22, 1, 0.36, 1] as const

/** 角落的天體註記 */
function HudLabel({
  icon,
  latin,
  meaning,
  align,
}: {
  icon: CelestialIconName
  latin: string
  meaning: string
  align: 'left' | 'right'
}) {
  return (
    <div
      className={`flex items-center gap-3 ${align === 'right' ? 'flex-row-reverse text-right' : ''}`}
    >
      <CelestialIcon name={icon} className="size-7 text-gold" strokeWidth={1.25} />
      <div>
        <p className="font-display text-[11px] tracking-[0.35em] text-gold">
          {latin}
        </p>
        <p className="mt-0.5 text-xs tracking-[0.2em] text-muted-foreground">
          {meaning}
        </p>
      </div>
    </div>
  )
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isClient = useIsClient()
  const hasHardwareWebGL = useHardwareWebGL()
  const { resolvedTheme } = useTheme()
  const reduceMotion = useReducedMotion()
  const isInView = useInView(sectionRef)

  // 捲動進度：Hero 頂端對齊視窗頂端時為 0，完全捲出時為 1
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const contentOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -140])
  const gridScale = useTransform(scrollYProgress, [0, 1], [1, 1.5])

  const isDark = isClient && resolvedTheme === 'dark'

  return (
    <section
      ref={sectionRef}
      className="relative -mt-16 h-svh min-h-[640px] w-full overflow-hidden bg-parchment"
    >
      {/* 3D 星系；沒有硬體 WebGL 時改顯示星點描繪的星系 */}
      <div className="absolute inset-0">
        {hasHardwareWebGL && (
          <Scene3D
            isDark={isDark}
            active={isInView}
            animate={!reduceMotion}
            progress={scrollYProgress}
          />
        )}
        {isClient && !hasHardwareWebGL && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-x-0 top-[8%] flex h-[52%] justify-center text-gold"
          >
            <GalaxyFallback className="h-full w-auto max-w-none" />
          </motion.div>
        )}
      </div>

      {/* 古星圖格線 */}
      <motion.div
        aria-hidden="true"
        style={{ scale: gridScale }}
        className="pointer-events-none absolute left-1/2 top-[34%] size-[min(150vh,150vw)] md:top-[30%] -translate-x-1/2 -translate-y-1/2 text-gold opacity-30 [mask-image:radial-gradient(circle,black_25%,transparent_68%)] dark:opacity-20"
      >
        <CelestialGrid className="size-full animate-orbit-slow motion-reduce:animate-none" />
      </motion.div>

      {/* 底部漸層銜接下一個區塊 */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-background" />

      {/* 標題 */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-end px-4 pb-[14vh] text-center md:pb-[12vh]"
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.2em' }}
          animate={{ opacity: 1, letterSpacing: '0.6em' }}
          transition={{ duration: 1.6, delay: 0.1, ease: EASE_OUT }}
          className="-mr-[0.6em] font-display text-[11px] font-semibold text-gold [text-shadow:0_0_4px_var(--color-parchment),0_0_10px_var(--color-parchment),0_0_18px_var(--color-parchment)] md:text-xs"
        >
          A TECH OBSERVATORY
        </motion.p>

        <ScrambleTitle
          text="水土曜來了"
          className="mt-4 font-serif text-6xl font-black tracking-[0.04em] text-stone-900 sm:text-7xl md:text-[min(6rem,12svh)] lg:text-[min(8rem,14svh)] dark:text-white dark:[text-shadow:0_0_40px_rgba(226,194,122,0.35)]"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: EASE_OUT }}
          className="mt-6 font-serif text-lg tracking-[0.25em] text-stone-700 md:text-2xl dark:text-slate-200"
        >
          邏輯與 BUG 的觀測紀錄
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-stone-500 dark:text-slate-400"
        >
          前端開發
          <CelestialIcon name="star" className="size-2 text-gold" />
          技術筆記
          <CelestialIcon name="star" className="size-2 text-gold" />
          攝影記錄
        </motion.p>

        <motion.a
          href="#observatory-index"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8, ease: EASE_OUT }}
          className="group pointer-events-auto mt-9 inline-flex items-center gap-3 rounded-full border border-gold/40 bg-background/30 px-7 py-3 text-sm tracking-[0.25em] text-foreground backdrop-blur-sm transition-colors duration-500 hover:border-gold hover:bg-gold/10"
        >
          <CelestialIcon
            name="star"
            className="size-3 text-gold transition-transform duration-700 group-hover:rotate-180"
          />
          開始觀測
        </motion.a>
      </motion.div>

      {/* 左上：今日曜日 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute left-4 top-20 z-10 md:left-8 md:top-24"
      >
        <WeekdayBadge />
      </motion.div>

      {/* 下方兩角：水星與土星的寓意 */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 2.2, ease: EASE_OUT }}
        className="absolute bottom-8 left-8 z-10 hidden md:block"
      >
        <HudLabel icon="mercury" latin="MERCURIUS" meaning="心智與邏輯" align="left" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 2.2, ease: EASE_OUT }}
        className="absolute bottom-8 right-8 z-10 hidden md:block"
      >
        <HudLabel icon="saturn" latin="SATURNUS" meaning="磨練與壓力" align="right" />
      </motion.div>

      {/* 捲動提示：滑落的彗星（畫面太矮時隱藏，避免壓到按鈕） */}
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 [@media(max-height:780px)]:hidden">
        <span className="font-display text-[10px] tracking-[0.4em] text-muted-foreground">
          SCROLL
        </span>
        <span className="relative h-12 w-px overflow-hidden bg-gold/20">
          <span className="absolute inset-x-0 top-0 h-1/3 animate-comet bg-gradient-to-b from-transparent to-gold motion-reduce:animate-none" />
        </span>
      </div>
    </section>
  )
}
