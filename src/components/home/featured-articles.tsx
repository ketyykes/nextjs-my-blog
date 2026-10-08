'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import dayjs from 'dayjs'
import { CelestialIcon, WEEKDAY_ICONS, WEEKDAY_KANJI } from '@/components/icons'
import { SectionHeading } from './section-heading'

interface FeaturedArticle {
  title: string
  date: string
  slug: string
  tags: string[]
}

interface FeaturedArticlesProps {
  articles: FeaturedArticle[]
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function FeaturedArticles({ articles }: FeaturedArticlesProps) {
  if (articles.length === 0) return null

  return (
    <section className="relative py-28">
      <div className="container mx-auto px-4">
        <SectionHeading
          latin="DIARIVM"
          title="最新觀測紀錄"
          description="最新的技術筆記與心得"
        />

        <ol className="mx-auto max-w-5xl border-t border-border/60">
          {articles.map((article, index) => {
            const date = dayjs(article.date)
            const weekday = date.day()

            return (
              <motion.li
                key={article.slug}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, delay: index * 0.07, ease: EASE_OUT }}
              >
                <Link
                  href={`/tech-page/${article.slug}`}
                  className="group relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 overflow-hidden border-b border-border/60 px-2 py-5 md:grid-cols-[10rem_1fr_auto_auto] md:px-4"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-gold/10 via-gold/5 to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100"
                  />

                  <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors duration-500 group-hover:text-gold">
                    <CelestialIcon
                      name={WEEKDAY_ICONS[weekday]}
                      className="size-4 text-gold/80"
                    />
                    <time dateTime={date.format('YYYY-MM-DD')}>
                      {date.format('YYYY.MM.DD')}
                    </time>
                    <span className="text-muted-foreground/70">
                      {WEEKDAY_KANJI[weekday]}
                    </span>
                  </div>

                  <h3 className="col-span-2 row-start-2 line-clamp-2 text-base font-medium leading-snug transition-[color,translate] duration-500 group-hover:translate-x-1 group-hover:text-gold md:col-span-1 md:row-start-auto md:text-lg">
                    {article.title}
                  </h3>

                  <div className="hidden gap-3 md:flex">
                    {article.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] tracking-wider text-muted-foreground"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <CelestialIcon
                    name="arrow-right"
                    className="size-5 -translate-x-2 text-gold opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
                  />
                </Link>
              </motion.li>
            )
          })}
        </ol>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-10 text-center"
        >
          <Link
            href="/tech-page"
            className="group inline-flex items-center gap-2 text-sm font-medium tracking-[0.2em] text-muted-foreground transition-colors hover:text-gold"
          >
            查看全部文章
            <CelestialIcon
              name="arrow-right"
              className="size-5 transition-transform duration-500 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
