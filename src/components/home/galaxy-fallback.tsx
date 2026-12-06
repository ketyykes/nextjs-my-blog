import { cn } from '@/lib/utils'
import { createRandom } from '@/lib/random'

interface GalaxyDot {
  x: number
  y: number
  r: number
  opacity: number
}

const ARM_COUNT = 4
const RADIUS = 100

/** 座標取到小數點後兩位，避免伺服器與瀏覽器字串化結果不同 */
function round(value: number) {
  return Math.round(value * 100) / 100
}

/** 與 3D 星系相同的旋臂模型，但只取少量點，以 SVG 繪製 */
function buildDots(count: number): GalaxyDot[] {
  const random = createRandom(20240407)
  const scatter = () => Math.pow(random(), 3) * (random() < 0.5 ? 1 : -1)
  const dots: GalaxyDot[] = []

  for (let i = 0; i < count; i++) {
    const radius = Math.pow(random(), 1.5) * RADIUS
    const angle = ((i % ARM_COUNT) / ARM_COUNT) * Math.PI * 2 + radius * 0.095
    const spread = 2 + radius * 0.2

    dots.push({
      x: round(Math.cos(angle) * radius + scatter() * spread),
      y: round(Math.sin(angle) * radius + scatter() * spread),
      r: round(0.25 + Math.pow(random(), 5) * 0.9),
      opacity: round(0.25 + (1 - radius / RADIUS) * 0.6),
    })
  }

  return dots
}

const DOTS = buildDots(1400)

/**
 * 星系點描（無硬體 WebGL 時取代 3D 場景）
 *
 * 以星點畫出螺旋旋臂並壓扁成斜視角，整個盤面以 CSS 緩慢自轉。
 * 星點跟著 currentColor，核心固定用黃（土），淺色模式才不會整團變成褐色。
 */
export function GalaxyFallback({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-120 -80 240 160"
      aria-hidden="true"
      focusable="false"
      className={cn('overflow-visible', className)}
    >
      <defs>
        <radialGradient id="galaxy-fallback-core">
          <stop offset="0%" stopColor="var(--huang)" stopOpacity={0.7} />
          <stop offset="35%" stopColor="var(--huang)" stopOpacity={0.18} />
          <stop offset="100%" stopColor="var(--huang)" stopOpacity={0} />
        </radialGradient>
      </defs>

      <g transform="rotate(-16) scale(1 0.55)">
        <g className="animate-orbit-slow motion-reduce:animate-none">
          {DOTS.map((dot, index) => (
            <circle
              key={index}
              cx={dot.x}
              cy={dot.y}
              r={dot.r}
              fill="currentColor"
              opacity={dot.opacity}
            />
          ))}
        </g>
        <circle r={38} fill="url(#galaxy-fallback-core)" />
      </g>
    </svg>
  )
}
