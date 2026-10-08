import Link from 'next/link'
import dayjs from 'dayjs'
import { CelestialIcon, WEEKDAY_ICONS, WEEKDAY_KANJI } from '@/components/icons'

interface ArticleCardProps {
  title: string
  date: string
  slug: string
}

/** 觀測日誌形式的文章列：發文當天的曜日天體、標題與日期 */
export function ArticleCard({ title, date, slug }: ArticleCardProps) {
  const publishedAt = dayjs(date)
  const weekday = publishedAt.day()
  const formattedDate = publishedAt.format('YYYY-MM-DD ddd')

  return (
    <Link href={`/tech-page/${slug}`} className="group block">
      <div
        data-slot="card"
        className="relative grid grid-cols-[auto_1fr_auto] items-center gap-4 overflow-hidden rounded-xl border border-border/70 bg-card/70 px-4 py-4 transition-colors duration-500 hover:border-gold/60 md:gap-5 md:px-6"
      >
        {/* 懸停時的金色光帶 */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-gold/12 via-gold/5 to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100"
        />

        <span
          className="relative flex size-11 shrink-0 flex-col items-center justify-center rounded-full border border-gold/30 text-gold transition-colors duration-500 group-hover:border-gold"
          title={`${WEEKDAY_KANJI[weekday]}曜日`}
        >
          <CelestialIcon
            name={WEEKDAY_ICONS[weekday]}
            className="size-5 transition-transform duration-700 group-hover:rotate-[18deg]"
          />
        </span>

        <div className="relative min-w-0">
          <h3 className="font-semibold leading-snug transition-[color,translate] duration-500 group-hover:translate-x-1 group-hover:text-gold md:text-lg">
            {title}
          </h3>
          <p className="mt-1 font-mono text-xs tracking-wider text-muted-foreground">
            <time dateTime={publishedAt.format('YYYY-MM-DD')}>
              {formattedDate}
            </time>
          </p>
        </div>

        <CelestialIcon
          name="arrow-right"
          className="relative size-5 -translate-x-2 text-gold opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
        />
      </div>
    </Link>
  )
}
