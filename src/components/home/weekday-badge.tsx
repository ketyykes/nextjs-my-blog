'use client'

import { useSyncExternalStore } from 'react'
import { CelestialIcon } from '@/components/icons'
import type { CelestialIconName } from '@/components/icons'

/** 日文曜日與對應的天體（索引同 Date#getDay，0 為星期日） */
const WEEKDAYS: Array<{ name: string; icon: CelestialIconName }> = [
  { name: '日曜日', icon: 'sun' },
  { name: '月曜日', icon: 'moon' },
  { name: '火曜日', icon: 'mars' },
  { name: '水曜日', icon: 'mercury' },
  { name: '木曜日', icon: 'jupiter' },
  { name: '金曜日', icon: 'venus' },
  { name: '土曜日', icon: 'saturn' },
]

const WEDNESDAY = 3
const SATURDAY = 6

const subscribe = () => () => {}

/** 今天是哪個曜日，以及距離下一個水曜日／土曜日還有幾天 */
function describeToday(day: number) {
  if (day === WEDNESDAY) return '水曜來了！'
  if (day === SATURDAY) return '土曜來了！'

  const daysToWednesday = (WEDNESDAY - day + 7) % 7
  const daysToSaturday = (SATURDAY - day + 7) % 7

  if (daysToWednesday < daysToSaturday) {
    return `距離水曜日還有 ${daysToWednesday} 天`
  }
  return `距離土曜日還有 ${daysToSaturday} 天`
}

/**
 * 今日曜日
 *
 * 日期只在瀏覽器端計算（靜態匯出的建置時間不等於瀏覽時間），
 * 伺服器端輸出空白佔位，避免 hydration 不一致。
 */
export function WeekdayBadge() {
  const day = useSyncExternalStore<number | null>(
    subscribe,
    () => new Date().getDay(),
    () => null
  )

  if (day === null) {
    return <div className="h-5" aria-hidden="true" />
  }

  const weekday = WEEKDAYS[day]

  return (
    <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-muted-foreground">
      <CelestialIcon name={weekday.icon} className="size-4 text-huang" />
      <span>今天是{weekday.name}</span>
      <span className="text-huang/60">·</span>
      <span>{describeToday(day)}</span>
    </p>
  )
}
