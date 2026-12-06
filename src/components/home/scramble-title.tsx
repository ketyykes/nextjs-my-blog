'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

/** 解碼過程中輪流閃過的天體符號 */
const GLYPHS = Array.from('☿♄☉☽♃♂♀✦✧⋆')
const FRAME_INTERVAL = 45
const FRAMES_BEFORE_FIRST = 14
const FRAMES_BETWEEN_CHARS = 7

interface ScrambleTitleProps {
  text: string
  className?: string
}

/**
 * 天體符號解碼標題
 *
 * 每個字先以占星符號亂數跳動，再依序「解碼」成正確文字；
 * 讀屏器透過 aria-label 讀到完整標題，減少動態效果時直接顯示。
 */
export function ScrambleTitle({ text, className }: ScrambleTitleProps) {
  const reduceMotion = useReducedMotion()
  const characters = Array.from(text)
  const [display, setDisplay] = useState(characters)

  useEffect(() => {
    if (reduceMotion) return

    const finalCharacters = Array.from(text)
    const lastFrame =
      FRAMES_BEFORE_FIRST + (finalCharacters.length - 1) * FRAMES_BETWEEN_CHARS
    let frame = 0

    const timer = window.setInterval(() => {
      frame += 1
      setDisplay(
        finalCharacters.map((character, index) => {
          const settleFrame = FRAMES_BEFORE_FIRST + index * FRAMES_BETWEEN_CHARS
          if (frame >= settleFrame) return character
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        })
      )
      if (frame >= lastFrame) window.clearInterval(timer)
    }, FRAME_INTERVAL)

    return () => window.clearInterval(timer)
  }, [reduceMotion, text])

  return (
    <h1 aria-label={text} className={className}>
      {display.map((character, index) => {
        const isSettled = character === characters[index]

        return (
          <motion.span
            key={index}
            aria-hidden="true"
            initial={{ opacity: 0, y: 28, filter: 'blur(14px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{
              delay: 0.25 + index * 0.12,
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              'inline-block w-[1em] text-center [font-variant-emoji:text]',
              !isSettled && 'text-huang'
            )}
          >
            {character}
          </motion.span>
        )
      })}
    </h1>
  )
}
