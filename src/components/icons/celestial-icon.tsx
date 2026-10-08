import type { CSSProperties, SVGProps } from 'react'
import { cn } from '@/lib/utils'

/**
 * 天文線稿 icon 組
 *
 * 以占星符號與天文儀器為主題手繪的 24x24 線稿，
 * 統一 1.5 筆劃、圓頭收尾，顏色跟隨 currentColor。
 * 純 SVG、無 client 端程式，可直接用在 server component。
 */

export type IconShape =
  | { type: 'path'; d: string }
  | { type: 'circle'; cx: number; cy: number; r: number; filled?: boolean }

export const ICON_SHAPES = {
  /** ☿ 水星：心智與邏輯 */
  mercury: [
    { type: 'path', d: 'M8 2.75a4 4 0 0 0 8 0' },
    { type: 'circle', cx: 12, cy: 10.75, r: 4 },
    { type: 'path', d: 'M12 14.75V21.5M9 18.25h6' },
  ],
  /** ♄ 土星：磨練與實作 */
  saturn: [
    { type: 'path', d: 'M9 2.5V15M6 6h6' },
    {
      type: 'path',
      d: 'M9 12c1-2 2.6-3 4.5-3 2 0 3.5 1.4 3.5 3.4 0 3.2-4.5 4.4-4.5 7.1 0 1.3 1 2 2.5 1.5',
    },
  ],
  /** ☽ 月亮：光的反射與記憶 */
  moon: [
    { type: 'path', d: 'M16 4.5A8 8 0 1 0 16 19.5A9 9 0 0 1 16 4.5Z' },
    { type: 'circle', cx: 19.5, cy: 8, r: 0.9, filled: true },
  ],
  /** ☉ 太陽：自我，外圈刻度兼作亮色主題圖示 */
  sun: [
    { type: 'circle', cx: 12, cy: 12, r: 5 },
    { type: 'circle', cx: 12, cy: 12, r: 1.25, filled: true },
    {
      type: 'path',
      d: 'M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.64 5.64l1.06 1.06M17.3 17.3l1.06 1.06M5.64 18.36l1.06-1.06M17.3 6.7l1.06-1.06',
    },
  ],
  /** ♂ 火星 */
  mars: [
    { type: 'circle', cx: 10, cy: 14, r: 5.5 },
    { type: 'path', d: 'M13.9 10.1L20 4M14.75 4H20v5.25' },
  ],
  /** ♃ 木星 */
  jupiter: [
    { type: 'path', d: 'M15 3.5v17M4.5 15.5h14' },
    {
      type: 'path',
      d: 'M4.5 15.5C8.5 13 10.5 10.5 10.5 7.75c0-2.15-1.5-3.5-3.25-3.5-1.65 0-2.65 1.15-2.5 2.5',
    },
  ],
  /** ♀ 金星 */
  venus: [
    { type: 'circle', cx: 12, cy: 9, r: 5.5 },
    { type: 'path', d: 'M12 14.5v7M8.75 18.5h6.5' },
  ],
  /** ✦ 四芒星：標籤、星表標記 */
  star: [
    {
      type: 'path',
      d: 'M12 3C12.7 8.2 15.8 11.3 21 12C15.8 12.7 12.7 15.8 12 21C11.3 15.8 8.2 12.7 3 12C8.2 11.3 11.3 8.2 12 3Z',
    },
  ],
  /** 望遠鏡鏡頭：搜尋（內含準星刻度） */
  search: [
    { type: 'circle', cx: 10.5, cy: 10.5, r: 6.5 },
    { type: 'circle', cx: 10.5, cy: 10.5, r: 0.6, filled: true },
    {
      type: 'path',
      d: 'M10.5 6.5V8M10.5 13v1.5M6.5 10.5H8M13 10.5h1.5M15.25 15.25L20.5 20.5',
    },
  ],
  /** 軌道線：選單 */
  menu: [
    { type: 'path', d: 'M4 7h16M4 12h10M4 17h13' },
    { type: 'circle', cx: 17.5, cy: 12, r: 1.1, filled: true },
  ],
  /** 關閉 */
  close: [{ type: 'path', d: 'M6.5 6.5l11 11M17.5 6.5l-11 11' }],
  /** 彗星箭頭：前往 */
  'arrow-right': [
    { type: 'path', d: 'M9 12h11M16 8l4 4-4 4' },
    { type: 'circle', cx: 6.25, cy: 12, r: 0.8, filled: true },
    { type: 'circle', cx: 3.5, cy: 12, r: 0.55, filled: true },
  ],
  /** 彗星箭頭：外部連結 */
  'arrow-up-right': [
    { type: 'path', d: 'M8.5 15.5L17.5 6.5M10.5 6.5h7v7' },
    { type: 'circle', cx: 6.25, cy: 17.75, r: 0.8, filled: true },
    { type: 'circle', cx: 4.25, cy: 19.75, r: 0.55, filled: true },
  ],
} satisfies Record<string, IconShape[]>

export type CelestialIconName = keyof typeof ICON_SHAPES

/** SVG 根節點的共用屬性 */
export const ICON_SVG_PROPS = {
  xmlns: 'http://www.w3.org/2000/svg',
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
} as const

/**
 * 輸出靜態 SVG 形狀
 *
 * draw 模式以 CSS 筆劃動畫（pathLength 正規化為 1）在載入時描繪，
 * 實心點最後淡入；減少動態效果時直接顯示完整圖形。
 */
function renderShapes(shapes: IconShape[], draw: boolean, drawDelay: number) {
  return shapes.map((shape, index) => {
    const key = `${shape.type}-${index}`
    const delay: CSSProperties = {
      animationDelay: `${drawDelay + index * 0.15}s`,
    }

    if (shape.type === 'circle' && shape.filled) {
      return (
        <circle
          key={key}
          cx={shape.cx}
          cy={shape.cy}
          r={shape.r}
          fill="currentColor"
          stroke="none"
          className={cn(draw && 'animate-glyph-fade motion-reduce:animate-none')}
          style={draw ? { animationDelay: `${drawDelay + 0.9}s` } : undefined}
        />
      )
    }

    const drawProps = draw
      ? {
          pathLength: 1,
          strokeDasharray: 1,
          className: 'animate-draw motion-reduce:animate-none',
          style: delay,
        }
      : {}

    if (shape.type === 'circle') {
      return (
        <circle key={key} cx={shape.cx} cy={shape.cy} r={shape.r} {...drawProps} />
      )
    }

    return <path key={key} d={shape.d} {...drawProps} />
  })
}

interface CelestialIconProps extends SVGProps<SVGSVGElement> {
  name: CelestialIconName
  /** 載入後以筆劃描繪出現（純 CSS 動畫） */
  draw?: boolean
}

export function CelestialIcon({
  name,
  className,
  strokeWidth = 1.5,
  draw = false,
  ...props
}: CelestialIconProps) {
  return (
    <svg
      {...ICON_SVG_PROPS}
      viewBox="0 0 24 24"
      strokeWidth={strokeWidth}
      className={cn('size-6 shrink-0', className)}
      {...props}
    >
      {renderShapes(ICON_SHAPES[name], draw, 0.1)}
    </svg>
  )
}

/** ☿♄ 品牌標誌：水星與土星符號並排，draw 時於載入後描繪 */
export function BrandMark({
  className,
  draw = false,
}: {
  className?: string
  draw?: boolean
}) {
  return (
    <svg
      {...ICON_SVG_PROPS}
      viewBox="0 0 40 24"
      strokeWidth={1.6}
      className={cn('h-6 w-10 shrink-0', className)}
    >
      <g>{renderShapes(ICON_SHAPES.mercury, draw, 0.1)}</g>
      <g transform="translate(16 0)">
        {renderShapes(ICON_SHAPES.saturn, draw, 0.4)}
      </g>
    </svg>
  )
}
