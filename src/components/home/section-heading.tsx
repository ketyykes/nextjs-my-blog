'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { CelestialIcon } from '@/components/icons'

interface SectionHeadingProps {
  /** 拉丁文小標，呼應古星圖的標註 */
  latin: string
  title: string
  description?: string
  align?: 'center' | 'start'
}

export function SectionHeading({
  latin,
  title,
  description,
  align = 'center',
}: SectionHeadingProps) {
  const isCenter = align === 'center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'mb-14 flex flex-col',
        isCenter ? 'items-center text-center' : 'items-start text-left'
      )}
    >
      <p className="font-display text-xs tracking-[0.5em] text-gold">{latin}</p>
      <h2 className="mt-3 font-serif text-3xl font-bold tracking-wide md:text-5xl">
        {title}
      </h2>
      <div className="mt-5 flex items-center gap-3 text-gold">
        {isCenter && (
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
        )}
        <CelestialIcon name="star" className="size-3" />
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
      </div>
      {description && (
        <p className="mt-4 text-muted-foreground">{description}</p>
      )}
    </motion.div>
  )
}
