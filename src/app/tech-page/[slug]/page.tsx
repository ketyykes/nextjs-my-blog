import { notFound } from 'next/navigation'
import { allArticles } from 'content-collections'
import dayjs from 'dayjs'
import Link from 'next/link'
import {
  ArticleCard,
  Pager,
  ArticleContent,
  GiscusComments,
  ReadingProgress,
} from '@/components/article'
import { PageHeader } from '@/components/layout'
import { CelestialIcon, WEEKDAY_ICONS, WEEKDAY_KANJI } from '@/components/icons'
import { tagToSlug } from '@/lib/tags'
import {
  getSortedArticles,
  getArticleBySlug,
  isPageNumber,
} from '@/lib/articles'
import { ARTICLES_PER_PAGE } from '@/lib/constants'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const sortedArticles = getSortedArticles()
  const totalPages = Math.ceil(sortedArticles.length / ARTICLES_PER_PAGE)

  // 生成分頁路徑（從第 2 頁開始）
  const pageParams = Array.from({ length: totalPages - 1 }, (_, i) => ({
    slug: String(i + 2),
  }))

  // 生成文章路徑
  const articleParams = allArticles.map((article) => ({
    slug: article.slug,
  }))

  return [...pageParams, ...articleParams]
}

export default async function TechPageDynamic({ params }: PageProps) {
  const { slug } = await params

  // 如果是分頁
  if (isPageNumber(slug)) {
    const currentPage = parseInt(slug, 10)

    if (currentPage < 2) {
      notFound()
    }

    const sortedArticles = getSortedArticles()
    const totalPages = Math.ceil(sortedArticles.length / ARTICLES_PER_PAGE)

    if (currentPage > totalPages) {
      notFound()
    }

    const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE
    const paginatedArticles = sortedArticles.slice(
      startIndex,
      startIndex + ARTICLES_PER_PAGE
    )

    return (
      <div className="container mx-auto px-4 pb-16">
        <PageHeader
          latin="MERCURIUS"
          title="技術文章"
          icon="mercury"
          description={`第 ${currentPage} 頁，共 ${totalPages} 頁`}
        />
        <div className="mx-auto max-w-3xl space-y-4">
          {paginatedArticles.map((article) => (
            <ArticleCard
              key={article._meta.path}
              title={article.title}
              date={article.date}
              slug={article.slug}
            />
          ))}
        </div>
        <Pager currentPage={currentPage} totalPages={totalPages} />
      </div>
    )
  }

  // 如果是文章
  const article = getArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  const publishedAt = dayjs(article.date)
  const weekday = publishedAt.day()
  const formattedDate = publishedAt.format('YYYY-MM-DD ddd')

  return (
    <div className="container mx-auto px-4 pb-16 pt-12 md:pt-20">
      <ReadingProgress />
      <article className="prose prose-slate mx-auto max-w-3xl dark:prose-invert prose-headings:font-serif prose-headings:tracking-wide prose-a:text-gold prose-a:decoration-gold/40 prose-a:underline-offset-4 hover:prose-a:decoration-gold prose-blockquote:border-l-gold/60 prose-hr:border-gold/30">
        <header className="not-prose mb-12 text-center">
          <p className="flex items-center justify-center gap-2 font-mono text-xs tracking-widest text-muted-foreground">
            <CelestialIcon
              name={WEEKDAY_ICONS[weekday]}
              className="size-4 text-gold"
            />
            <time dateTime={publishedAt.format('YYYY-MM-DD')}>
              {formattedDate}
            </time>
            <span aria-hidden="true">·</span>
            <span>{WEEKDAY_KANJI[weekday]}曜日的觀測</span>
          </p>
          <h1 className="mt-5 font-serif text-3xl font-black leading-tight tracking-wide md:text-5xl md:leading-tight">
            {article.title}
          </h1>
          {article.tags.length > 0 && (
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {article.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/tags/${tagToSlug(tag)}`}
                  className="rounded-full border border-gold/30 px-3 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-gold hover:text-gold"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}
          <div
            aria-hidden="true"
            className="mt-8 flex items-center justify-center gap-3 text-gold"
          >
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold/70" />
            <CelestialIcon name="star" className="size-3" />
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold/70" />
          </div>
        </header>
        <ArticleContent html={article.html} />
      </article>
      <div className="mx-auto max-w-3xl">
        <GiscusComments />
      </div>
    </div>
  )
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params

  // 如果是分頁
  if (isPageNumber(slug)) {
    return {
      title: `技術文章 - 第 ${slug} 頁`,
      description: `水土曜來了技術文章列表 - 第 ${slug} 頁`,
    }
  }

  // 如果是文章
  const article = getArticleBySlug(slug)

  if (!article) {
    return { title: '文章不存在' }
  }

  return {
    title: article.title,
    description: article.content.slice(0, 160),
  }
}
