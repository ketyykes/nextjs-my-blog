import { ArticleCard, Pager } from '@/components/article'
import { PageHeader } from '@/components/layout'
import { getSortedArticles } from '@/lib/articles'
import { ARTICLES_PER_PAGE } from '@/lib/constants'

export default function TechPage() {
  const sortedArticles = getSortedArticles()
  const totalPages = Math.ceil(sortedArticles.length / ARTICLES_PER_PAGE)
  const paginatedArticles = sortedArticles.slice(0, ARTICLES_PER_PAGE)

  return (
    <div className="container mx-auto px-4 pb-16">
      <PageHeader
        latin="MERCURIUS"
        title="技術文章"
        icon="mercury"
        description={`心智與邏輯的觀測紀錄，共 ${sortedArticles.length} 篇`}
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
      <Pager currentPage={1} totalPages={totalPages} />
    </div>
  )
}

export const metadata = {
  title: '技術文章',
  description: '水土曜來了技術文章列表',
}
