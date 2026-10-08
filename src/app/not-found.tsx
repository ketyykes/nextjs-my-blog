import type { Metadata } from 'next'
import Link from 'next/link'
import { CelestialIcon } from '@/components/icons'
import { PageHeader } from '@/components/layout'

export const metadata: Metadata = {
  title: 'Not Found',
}

export default function NotFound() {
  return (
    <div className="container mx-auto flex min-h-[calc(100vh-132px)] flex-col items-center justify-center px-4 pb-16">
      <PageHeader
        latin="CDIV · 404"
        title="迷航在深空中"
        icon="moon"
        description="抱歉，你輸入的頁面無法被找到。這個座標上沒有任何星體，回到熟悉的星域吧。"
      />
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-3 rounded-full bg-gold px-7 py-3 text-sm tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-90"
        >
          <CelestialIcon name="star" className="size-3" />
          返回首頁
        </Link>
        <Link
          href="/tech-page"
          className="inline-flex items-center gap-3 rounded-full border border-gold/40 px-7 py-3 text-sm tracking-[0.2em] transition-colors hover:border-gold hover:bg-gold/10"
        >
          <CelestialIcon name="mercury" className="size-4 text-gold" />
          技術文章
        </Link>
      </div>
    </div>
  )
}
