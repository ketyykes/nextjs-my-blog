import { cn } from '@/lib/utils'

/**
 * 古星圖格線（純 SVG）
 *
 * 同心赤緯圈、放射赤經線、外圈度數刻度、傾斜的黃道橢圓、
 * 羅馬數字時角，以及北斗七星與仙后座兩組星座連線。
 */

/** 四捨五入到小數兩位，確保伺服器與瀏覽器輸出一致 */
function round(value: number) {
  return Math.round(value * 100) / 100
}

function polar(radius: number, degrees: number) {
  const radians = (degrees * Math.PI) / 180
  return {
    x: round(Math.cos(radians) * radius),
    y: round(Math.sin(radians) * radius),
  }
}

const TICKS = Array.from({ length: 72 }, (_, index) => {
  const degrees = index * 5
  const isMajor = index % 6 === 0
  return {
    degrees,
    start: polar(isMajor ? 452 : 466, degrees),
    end: polar(480, degrees),
  }
})

const MERIDIANS = Array.from({ length: 12 }, (_, index) => ({
  start: polar(120, index * 30),
  end: polar(452, index * 30),
}))

const NUMERALS = [
  'XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI',
].map((label, index) => ({
  label,
  // 從正上方開始順時針排列
  position: polar(420, index * 30 - 90),
}))

const CONSTELLATIONS = [
  {
    // 北斗七星
    stars: [
      [120, -300],
      [165, -290],
      [205, -275],
      [240, -250],
      [250, -205],
      [310, -200],
      [320, -245],
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 3],
    ],
  },
  {
    // 仙后座
    stars: [
      [-330, 180],
      [-290, 230],
      [-245, 195],
      [-205, 245],
      [-160, 205],
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
]

export function CelestialGrid({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-500 -500 1000 1000"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      focusable="false"
      className={cn('overflow-visible', className)}
    >
      {/* 赤緯圈 */}
      <circle r={480} strokeWidth={1} />
      <circle r={452} strokeWidth={0.6} />
      <circle r={360} strokeWidth={0.6} strokeDasharray="2 6" />
      <circle r={240} strokeWidth={0.6} />
      <circle r={120} strokeWidth={0.6} strokeDasharray="1 5" />

      {/* 赤經線 */}
      {MERIDIANS.map(({ start, end }, index) => (
        <line
          key={index}
          x1={start.x}
          y1={start.y}
          x2={end.x}
          y2={end.y}
          strokeWidth={0.5}
          strokeDasharray="3 7"
        />
      ))}

      {/* 外圈刻度 */}
      {TICKS.map(({ degrees, start, end }) => (
        <line
          key={degrees}
          x1={start.x}
          y1={start.y}
          x2={end.x}
          y2={end.y}
          strokeWidth={0.8}
        />
      ))}

      {/* 黃道 */}
      <ellipse
        rx={430}
        ry={150}
        transform="rotate(-23.44)"
        strokeWidth={0.8}
        strokeDasharray="5 8"
      />

      {/* 時角 */}
      {NUMERALS.map(({ label, position }) => (
        <text
          key={label}
          x={position.x}
          y={position.y}
          fill="currentColor"
          stroke="none"
          fontSize={16}
          textAnchor="middle"
          dominantBaseline="central"
          style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.1em' }}
        >
          {label}
        </text>
      ))}

      {/* 星座 */}
      {CONSTELLATIONS.map((constellation, constellationIndex) => (
        <g key={constellationIndex}>
          {constellation.lines.map(([from, to]) => (
            <line
              key={`${from}-${to}`}
              x1={constellation.stars[from][0]}
              y1={constellation.stars[from][1]}
              x2={constellation.stars[to][0]}
              y2={constellation.stars[to][1]}
              strokeWidth={0.8}
              opacity={0.7}
            />
          ))}
          {constellation.stars.map(([x, y]) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r={3.5}
              fill="currentColor"
              stroke="none"
            />
          ))}
        </g>
      ))}
    </svg>
  )
}
