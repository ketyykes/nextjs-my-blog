import { cn } from '@/lib/utils'

interface SealMarkProps {
  className?: string
  /** 空心表示「不是目前所在」，實心表示「目前所在」；狀態靠記號而不只靠顏色 */
  hollow?: boolean
}

/**
 * 赤色小方印
 *
 * 五行七曜配色裡唯一的「印記」：標示目前所在的導覽項目，也是分隔線中央的落款。
 * 顏色跟著 currentColor，預設由外層給 `text-zhu`。
 */
export function SealMark({ className, hollow = false }: SealMarkProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className={cn('size-2.5 shrink-0', className)}
      data-hollow={hollow ? 'true' : undefined}
    >
      <rect
        x="0.75"
        y="0.75"
        width="10.5"
        height="10.5"
        rx="1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {!hollow && <rect x="3.5" y="3.5" width="5" height="5" fill="currentColor" />}
    </svg>
  )
}

interface SealDividerProps {
  className?: string
  /** center：兩側都有朱絲欄雙線；start：只有右側（給靠左對齊的標題用） */
  align?: 'center' | 'start'
}

/** 朱絲欄雙細線夾一枚方印，取代原本的金色漸層加星星分隔線 */
export function SealDivider({ className, align = 'center' }: SealDividerProps) {
  const rule = (
    <span className="h-[5px] w-12 border-y border-current opacity-60" />
  )

  return (
    <div
      aria-hidden="true"
      className={cn('flex items-center gap-3 text-zhu', className)}
    >
      {align === 'center' && rule}
      <SealMark className="size-3" />
      {rule}
    </div>
  )
}
