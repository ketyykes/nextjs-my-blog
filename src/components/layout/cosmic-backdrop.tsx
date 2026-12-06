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

/** 星官裡的星：敦煌星圖用三種顏色區分三家星官，這裡對應赤、黃與空心 */
type ConstellationStarTone = 'zhu' | 'huang' | 'hollow' | 'plain'

interface Constellation {
  /** 星點座標（在 180 x 180 的畫布內） */
  stars: Array<{ x: number; y: number; tone: ConstellationStarTone }>
  /** 連線，記錄兩端星點的索引 */
  links: Array<[number, number]>
  /** 在視窗中的位置（Tailwind 類別） */
  position: string
}

/** 四組星官，只放在左右邊緣，讓閱讀欄保持素面 */
const CONSTELLATIONS: Constellation[] = [
  {
    position: 'left-[3vw] top-[14%]',
    stars: [
      { x: 20, y: 20, tone: 'zhu' },
      { x: 80, y: 60, tone: 'plain' },
      { x: 68, y: 130, tone: 'hollow' },
      { x: 130, y: 170, tone: 'huang' },
      { x: 160, y: 40, tone: 'plain' },
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [1, 4],
    ],
  },
  {
    position: 'left-[4vw] top-[60%]',
    stars: [
      { x: 10, y: 20, tone: 'hollow' },
      { x: 60, y: 60, tone: 'zhu' },
      { x: 120, y: 50, tone: 'plain' },
      { x: 160, y: 110, tone: 'huang' },
      { x: 100, y: 160, tone: 'plain' },
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  {
    position: 'right-[3vw] top-[12%]',
    stars: [
      { x: 20, y: 10, tone: 'huang' },
      { x: 70, y: 70, tone: 'zhu' },
      { x: 150, y: 50, tone: 'plain' },
      { x: 60, y: 150, tone: 'hollow' },
      { x: 120, y: 175, tone: 'plain' },
    ],
    links: [
      [0, 1],
      [1, 2],
      [1, 3],
      [3, 4],
    ],
  },
  {
    position: 'right-[4vw] top-[58%]',
    stars: [
      { x: 20, y: 60, tone: 'plain' },
      { x: 80, y: 20, tone: 'zhu' },
      { x: 140, y: 60, tone: 'hollow' },
      { x: 110, y: 130, tone: 'huang' },
      { x: 40, y: 120, tone: 'plain' },
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
    ],
  },
]

function ConstellationStar({
  x,
  y,
  tone,
}: {
  x: number
  y: number
  tone: ConstellationStarTone
}) {
  if (tone === 'hollow') {
    return (
      <circle
        cx={x}
        cy={y}
        r={3.5}
        fill="var(--background)"
        stroke="currentColor"
        strokeWidth={1.2}
      />
    )
  }

  let fill = 'currentColor'
  if (tone === 'zhu') {
    fill = 'var(--zhu)'
  } else if (tone === 'huang') {
    fill = 'var(--huang)'
  }

  return <circle cx={x} cy={y} r={tone === 'plain' ? 2.5 : 3.5} fill={fill} />
}

/** 讓星點避開中央閱讀欄：兩側清楚、中間淡出 */
const READING_COLUMN_MASK =
  '[mask-image:linear-gradient(90deg,black,black_16%,transparent_32%,transparent_68%,black_84%,black)]'

/**
 * 全站共用的星空背景
 *
 * 固定在視窗後方：左上 Hα 暖橘、右下 OIII 青綠的極淡星雲，
 * 星點與敦煌星圖式的點線星官只在左右兩側，中央閱讀欄保持素面。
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
        className={`absolute inset-0 size-full text-foreground opacity-30 dark:opacity-70 ${READING_COLUMN_MASK}`}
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
      <div
        className={`absolute inset-0 text-foreground opacity-35 dark:opacity-80 ${READING_COLUMN_MASK}`}
      >
        {TWINKLING_STARS.map((star, index) => (
          <span
            key={index}
            className="absolute animate-twinkle rounded-full bg-current motion-reduce:animate-none"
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

      {/* 星官：寬螢幕才有足夠的邊緣空間 */}
      {CONSTELLATIONS.map((constellation, index) => (
        <svg
          key={index}
          data-constellation=""
          viewBox="-6 -6 192 192"
          className={`absolute hidden size-44 text-foreground opacity-60 lg:block dark:opacity-70 ${constellation.position}`}
        >
          {constellation.links.map(([from, to]) => {
            const a = constellation.stars[from]
            const b = constellation.stars[to]
            return (
              <line
                key={`${from}-${to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="currentColor"
                strokeWidth={0.8}
                opacity={0.45}
              />
            )
          })}
          {constellation.stars.map((star, starIndex) => (
            <ConstellationStar key={starIndex} {...star} />
          ))}
        </svg>
      ))}
    </div>
  )
}
