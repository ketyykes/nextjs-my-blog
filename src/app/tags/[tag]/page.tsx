import { notFound } from 'next/navigation'
import { ArticleCard } from '@/components/article'
import { PageHeader } from '@/components/layout'
import {
  getAllUniqueTags,
  tagToSlug,
  findOriginalTag,
  getArticlesByTag,
} from '@/lib/tags'

interface PageProps {
  params: Promise<{ tag: string }>
}

export async function generateStaticParams() {
  const tags = getAllUniqueTags()
  return tags.map((tag) => ({
    tag: tagToSlug(tag),
  }))
}

export async function generateMetadata({ params }: PageProps) {
  const { tag: kebabTag } = await params
  const originalTag = findOriginalTag(kebabTag)

  if (!originalTag) {
    return { title: '標籤不存在' }
  }

  return {
    title: originalTag,
    description: `標籤「${originalTag}」的所有文章`,
  }
}

export default async function TagPage({ params }: PageProps) {
  const { tag: kebabTag } = await params
  const originalTag = findOriginalTag(kebabTag)

  if (!originalTag) {
    notFound()
  }

  const articles = getArticlesByTag(originalTag)

  return (
    <div className="container mx-auto px-4 pb-16">
      <PageHeader
        latin="CONSTELLATIO"
        title={`標籤：${originalTag}`}
        icon="star"
        description={`共 ${articles.length} 篇文章`}
      />
      <div className="mx-auto max-w-3xl space-y-4">
        {articles.map((article) => (
          <ArticleCard
            key={article._meta.path}
            title={article.title}
            date={article.date}
            slug={article.slug}
          />
        ))}
      </div>
    </div>
  )
}
