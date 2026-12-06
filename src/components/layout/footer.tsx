import Link from 'next/link'
import { BrandMark, CelestialIcon } from '@/components/icons'
import type { CelestialIconName } from '@/components/icons'
import { SealMark } from './seal-mark'

const footerLinks: Array<{
  href: string
  label: string
  icon: CelestialIconName
}> = [
  { href: '/tech-page', label: '技術文章', icon: 'mercury' },
  { href: '/portfolio', label: '作品集', icon: 'saturn' },
  { href: '/photo', label: '攝影集', icon: 'moon' },
  { href: '/about', label: '關於我', icon: 'sun' },
  { href: '/tags', label: '標籤', icon: 'star' },
]

const externalLinks = [
  { href: 'https://note.wedsatcoming.com', label: '筆記站' },
  { href: 'https://github.com/ketyykes', label: 'GitHub' },
]

export function Footer() {
  return (
    <footer className="relative border-t bg-background">
      {/* 方印分隔線 */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 flex -translate-y-1/2 items-center"
      >
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-border" />
        <SealMark className="mx-3 size-3 text-zhu" />
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-border" />
      </div>

      <div className="container mx-auto grid gap-10 px-4 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        {/* 品牌 */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-serif text-lg font-bold tracking-wide"
          >
            <BrandMark className="text-huang" />
            水土曜來了
          </Link>
          <p className="mt-3 text-sm text-muted-foreground">
            邏輯與 BUG 的觀測紀錄
          </p>
          <p className="mt-1 font-display text-[11px] tracking-[0.3em] text-huang/80">
            MERCURIUS · SATURNUS
          </p>
        </div>

        {/* 站內導覽 */}
        <nav aria-label="頁尾導覽">
          <p className="font-display text-xs tracking-[0.3em] text-huang">
            INDEX
          </p>
          <ul className="mt-4 space-y-2.5">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <CelestialIcon
                    name={link.icon}
                    className="size-4 text-huang/70 transition-transform duration-500 group-hover:rotate-12 group-hover:text-zhu"
                  />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* 外部連結 */}
        <div>
          <p className="font-display text-xs tracking-[0.3em] text-huang">
            ELSEWHERE
          </p>
          <ul className="mt-4 space-y-2.5">
            {externalLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <CelestialIcon
                    name="arrow-up-right"
                    className="size-4 text-huang/70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zhu"
                  />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="container mx-auto px-4 py-5 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} 水土曜來了。All rights reserved.
        </div>
      </div>
    </footer>
  )
}
