import type { ReactNode } from 'react'
import { CelestialIcon } from '@/components/icons'
import type { CelestialIconName } from '@/components/icons'
import { SealDivider } from './seal-mark'

interface PageHeaderProps {
  /** 拉丁文標籤，例如 MERCURIUS */
  latin: string
  title: string
  /** 對應的天體符號 */
  icon: CelestialIconName
  description?: ReactNode
}

/**
 * 各頁共用的頁首：天體符號繞著軌道環描繪出現，下方是標題，標題下方是拉丁學名
 *
 * 取代原本的夜景照片橫幅；純 CSS 動畫，伺服器元件即可渲染。
 */
export function PageHeader({ latin, title, icon, description }: PageHeaderProps) {
  return (
    <header className="relative w-full overflow-hidden pb-12 pt-16 text-center md:pb-16 md:pt-24">
      <div className="relative mx-auto flex size-28 items-center justify-center md:size-32">
        {/* 兩道傾斜的軌道環，各自以不同速度轉動 */}
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-orbit rounded-full border border-dashed border-huang/40 motion-reduce:animate-none"
        />
        <span
          aria-hidden="true"
          className="absolute -inset-4 rotate-[-18deg] scale-y-[0.42] rounded-full border border-huang/25"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-orbit-fast motion-reduce:animate-none"
        >
          <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-huang" />
        </span>

        <CelestialIcon
          name={icon}
          draw
          strokeWidth={1.1}
          className="size-14 text-huang md:size-16"
        />
      </div>

      <h1 className="relative mt-8 font-serif text-4xl font-black tracking-wide duration-1000 animate-in fade-in-0 slide-in-from-bottom-3 fill-mode-both [animation-delay:200ms] md:text-5xl">
        {title}
      </h1>
      {/* 拉丁文在標題下方，像圖鑑裡中文名下的學名 */}
      <p className="relative mt-3 font-display text-xs tracking-[0.5em] text-huang duration-1000 animate-in fade-in-0 fill-mode-both [animation-delay:350ms]">
        {latin}
      </p>

      <SealDivider className="relative mt-5 justify-center" />

      {description && (
        <p className="relative mx-auto mt-5 max-w-xl px-4 text-sm leading-7 tracking-wider text-muted-foreground duration-1000 animate-in fade-in-0 fill-mode-both [animation-delay:500ms] md:text-base">
          {description}
        </p>
      )}
    </header>
  )
}
