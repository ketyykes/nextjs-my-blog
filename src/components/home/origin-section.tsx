'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CelestialIcon } from '@/components/icons'
import { CelestialGrid } from './celestial-grid'
import { SectionHeading } from './section-heading'

/** 水星（內圈、快）與土星（外圈、慢）繞行的軌道圖 */
function OrbitDiagram() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-[26rem] text-gold"
    >
      <CelestialGrid className="absolute inset-0 size-full animate-orbit-slow opacity-25 motion-reduce:animate-none" />

      {/* 土星軌道 */}
      <div className="absolute inset-[16%] rounded-full border border-gold/30" />
      <div className="absolute inset-[16%] animate-orbit motion-reduce:animate-none">
        <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-background p-2 ring-1 ring-gold/40">
          <CelestialIcon
            name="saturn"
            className="size-7 animate-orbit [animation-direction:reverse] motion-reduce:animate-none"
          />
        </span>
      </div>

      {/* 水星軌道 */}
      <div className="absolute inset-[33%] rounded-full border border-dashed border-gold/40" />
      <div className="absolute inset-[33%] animate-orbit-fast motion-reduce:animate-none">
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rounded-full bg-background p-1.5 ring-1 ring-gold/40">
          <CelestialIcon
            name="mercury"
            className="size-6 animate-orbit-fast [animation-direction:reverse] motion-reduce:animate-none"
          />
        </span>
      </div>

      {/* 中心星 */}
      <div className="absolute inset-0 flex items-center justify-center">
        <CelestialIcon
          name="star"
          className="size-10 animate-twinkle drop-shadow-[0_0_14px_var(--gold)] motion-reduce:animate-none"
        />
      </div>
    </div>
  )
}

/** 名字的由來：說明「水土曜」的寓意，取代制式的 CTA 區塊 */
export function OriginSection() {
  return (
    <section className="relative overflow-hidden py-28">
      <div className="container mx-auto grid max-w-6xl items-center gap-16 px-4 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -20 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <OrbitDiagram />
        </motion.div>

        <div>
          <SectionHeading latin="NOMEN" title="水曜日與土曜日" align="start" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="-mt-6 space-y-4 leading-loose text-muted-foreground"
          >
            <p>
              在日語裡，水曜日與土曜日是星期三和星期六，也分別代表
              <span className="text-foreground">水星</span>與
              <span className="text-foreground">土星</span>。
            </p>
            <p>
              占星學中，水星象徵心智活動與邏輯思維；土星則隱含著困難、壓力與磨練。
            </p>
            <p>
              這個部落格記錄的，就是邏輯思考遇上 BUG 時，一次又一次除錯的過程。
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="/tech-page"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-medium tracking-[0.2em] text-background transition-opacity hover:opacity-90"
            >
              閱讀技術文章
              <CelestialIcon
                name="arrow-right"
                className="size-5 transition-transform duration-500 group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/photo"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-gold/40 px-7 py-3 text-sm font-medium tracking-[0.2em] transition-colors hover:border-gold hover:bg-gold/10"
            >
              <CelestialIcon name="moon" className="size-4 text-gold" />
              瀏覽攝影集
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
