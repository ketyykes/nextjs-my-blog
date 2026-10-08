'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { ICON_SHAPES, ICON_SVG_PROPS } from '@/components/icons'
import type { CelestialIconName, IconShape } from '@/components/icons'

interface DrawnIconProps {
  name: CelestialIconName
  className?: string
  strokeWidth?: number
  /** 描繪動畫延遲（秒） */
  delay?: number
}

/**
 * 進入視窗時以筆劃描繪出現的天文線稿 icon（首頁專用）
 *
 * 一般 icon 為純 SVG；需要「捲動到才描繪」時才用這個版本，
 * 讓 framer-motion 只出現在首頁的 bundle。
 */
export function DrawnIcon({
  name,
  className,
  strokeWidth = 1.5,
  delay = 0,
}: DrawnIconProps) {
  const shapes: IconShape[] = ICON_SHAPES[name]

  return (
    <svg
      {...ICON_SVG_PROPS}
      viewBox="0 0 24 24"
      strokeWidth={strokeWidth}
      className={cn('size-6 shrink-0', className)}
    >
      {shapes.map((shape, index) => {
        const key = `${shape.type}-${index}`

        if (shape.type === 'circle' && shape.filled) {
          return (
            <motion.circle
              key={key}
              cx={shape.cx}
              cy={shape.cy}
              r={shape.r}
              fill="currentColor"
              stroke="none"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: delay + 0.9, duration: 0.4 }}
            />
          )
        }

        const drawAnimation = {
          initial: { pathLength: 0, opacity: 0 },
          whileInView: { pathLength: 1, opacity: 1 },
          viewport: { once: true },
          transition: {
            delay: delay + index * 0.15,
            duration: 1.1,
            ease: 'easeInOut' as const,
          },
        }

        if (shape.type === 'circle') {
          return (
            <motion.circle
              key={key}
              cx={shape.cx}
              cy={shape.cy}
              r={shape.r}
              {...drawAnimation}
            />
          )
        }

        return <motion.path key={key} d={shape.d} {...drawAnimation} />
      })}
    </svg>
  )
}
