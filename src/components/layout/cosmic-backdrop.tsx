import { createRandom } from '@/lib/random'

interface BackdropStar {
  x: number
  y: number
  r: number
  opacity: number
  /** 閃爍動畫延遲（秒）；null 表示不閃爍 */
  twinkleDelay: number | null
}

/** 座標取到小數點後兩位，避免伺服器與瀏覽器字串化結果不同 */
function round(value: number) {
  return Math.round(value * 100) / 100
}

function buildStars(count: number): BackdropStar[] {
  const random = createRandom(7319)
  const stars: BackdropStar[] = []

  for (let i = 0; i < count; i++) {
    const brightness = Math.pow(random(), 3)
    stars.push({
      x: round(random() * 1000),
      y: round(random() * 1000),
      r: round(0.5 + brightness * 1.5),
      opacity: round(0.25 + brightness * 0.6),
      // 約八分之一的星星會閃爍
      twinkleDelay: random() < 0.125 ? round(random() * 6) : null,
    })
  }

  return stars
}

const STARS = buildStars(240)
/** 靜態星點畫在同一張 SVG；閃爍的星星另外用 HTML 元素，讓動畫交給合成器處理 */
const STATIC_STARS = STARS.filter((star) => star.twinkleDelay === null)
const TWINKLING_STARS = STARS.filter((star) => star.twinkleDelay !== null)

/**
 * 全站共用的星空背景
 *
 * 固定在視窗後方：深色模式是帶星雲色暈的夜空，淺色模式是羊皮紙上的墨點星圖。
 * 純 SVG 與 CSS，不需要 JavaScript；閃爍動畫只動透明度與縮放，不會讓頁面重繪。
 */
export function CosmicBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* 星雲色暈 */}
      <div className="absolute inset-0 bg-[radial-gradient(55%_45%_at_12%_8%,var(--nebula-a),transparent),radial-gradient(50%_45%_at_92%_88%,var(--nebula-b),transparent)]" />

      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full text-stone-700 opacity-35 dark:text-slate-200 dark:opacity-80"
      >
        {STATIC_STARS.map((star, index) => (
          <circle
            key={index}
            cx={star.x}
            cy={star.y}
            r={star.r}
            fill="currentColor"
            opacity={star.opacity}
          />
        ))}
      </svg>

      {/* SVG 子元素做動畫會讓整張 SVG 每幀重繪；獨立元素的透明度與縮放動畫則不需要 */}
      <div className="absolute inset-0 text-stone-700 opacity-40 dark:text-slate-100 dark:opacity-90">
        {TWINKLING_STARS.map((star, index) => (
          <span
            key={index}
            className="absolute animate-twinkle rounded-full bg-current shadow-[0_0_6px_currentColor] motion-reduce:animate-none"
            style={{
              left: `${star.x / 10}%`,
              top: `${star.y / 10}%`,
              width: `${star.r * 2.4}px`,
              height: `${star.r * 2.4}px`,
              animationDelay: `${star.twinkleDelay}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
