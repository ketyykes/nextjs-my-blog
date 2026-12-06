'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { SealDivider } from '@/components/layout/seal-mark'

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
      <h2 className="font-serif text-3xl font-bold tracking-wide md:text-5xl">
        {title}
      </h2>
      {/* 拉丁文在標題下方，像圖鑑裡中文名下的學名 */}
      <p className="mt-3 font-display text-xs tracking-[0.5em] text-huang">{latin}</p>
      <SealDivider className="mt-5" align={isCenter ? 'center' : 'start'} />
      {description && (
        <p className="mt-4 text-muted-foreground">{description}</p>
      )}
    </motion.div>
  )
}
