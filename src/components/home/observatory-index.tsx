'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CelestialIcon } from '@/components/icons'
import type { CelestialIconName } from '@/components/icons'
import { DrawnIcon } from './drawn-icon'
import { SectionHeading } from './section-heading'

interface CatalogueEntry {
  href: string
  numeral: string
  label: string
  latin: string
  meaning: string
  description: string
  icon: CelestialIconName
}

/** 每個入口對應一顆天體與它在占星學中的寓意 */
const entries: CatalogueEntry[] = [
  {
    href: '/tech-page',
    numeral: 'I',
    label: '技術文章',
    latin: 'MERCURIUS',
    meaning: '心智與邏輯',
    description: '120+ 篇前端、React、TypeScript 技術筆記',
    icon: 'mercury',
  },
  {
    href: '/portfolio',
    numeral: 'II',
    label: '作品集',
    latin: 'SATURNUS',
    meaning: '磨練與實作',
    description: 'Side projects 與實作作品展示',
    icon: 'saturn',
  },
  {
    href: '/photo',
    numeral: 'III',
    label: '攝影集',
    latin: 'LUNA',
    meaning: '光的反射與記憶',
    description: '街拍、旅行、日常攝影記錄',
    icon: 'moon',
  },
  {
    href: '/about',
    numeral: 'IV',
    label: '關於我',
    latin: 'SOL',
    meaning: '自我與起點',
    description: '自我介紹與聯絡方式',
    icon: 'sun',
  },
]

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function ObservatoryIndex() {
  return (
    <section id="observatory-index" className="relative scroll-mt-16 py-28">
      <div className="container mx-auto px-4">
        <SectionHeading
          latin="CATALOGVS"
          title="觀測目錄"
          description="四顆星，四個入口"
        />

        <ul className="mx-auto max-w-5xl border-b border-border/60">
          {entries.map((entry, index) => (
            <motion.li
              key={entry.href}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: index * 0.08, ease: EASE_OUT }}
              className="relative"
            >
              {/* 分隔線由左向右描繪 */}
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: 0.1 + index * 0.08, ease: 'easeInOut' }}
                className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-gold/70 via-border to-border/40"
              />

              <Link
                href={entry.href}
                className="group relative grid grid-cols-[3.5rem_1fr_auto] items-center gap-x-5 gap-y-1 overflow-hidden px-2 py-8 md:grid-cols-[4.5rem_3rem_15rem_1fr_auto] md:gap-x-8 md:px-4"
              >
                {/* 懸停時的金色光帶 */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-gold/15 via-gold/5 to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100"
                />

                <DrawnIcon
                  name={entry.icon}
                  delay={0.2 + index * 0.1}
                  strokeWidth={1.2}
                  className="row-span-2 size-12 text-gold transition-transform duration-700 group-hover:rotate-[18deg] group-hover:scale-110 md:row-span-1 md:size-14"
                />

                <span className="hidden font-display text-sm text-gold/70 md:block">
                  {entry.numeral}
                </span>

                <div className="col-start-2 md:col-start-auto">
                  <h3 className="font-serif text-2xl font-bold tracking-wide transition-transform duration-500 group-hover:translate-x-1 md:text-3xl">
                    {entry.label}
                  </h3>
                  <p className="mt-1 font-display text-[10px] tracking-[0.35em] text-muted-foreground">
                    {entry.latin} · {entry.meaning}
                  </p>
                </div>

                <p className="col-start-2 text-sm text-muted-foreground md:col-start-auto">
                  {entry.description}
                </p>

                <CelestialIcon
                  name="arrow-right"
                  className="col-start-3 row-span-2 row-start-1 size-6 self-center text-muted-foreground transition-all duration-500 group-hover:translate-x-1 group-hover:text-gold md:col-start-auto md:row-span-1 md:row-start-auto"
                />
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
