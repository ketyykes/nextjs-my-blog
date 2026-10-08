import { getSortedArticles } from '@/lib/articles'
import {
  HomeShell,
  HeroSection,
  ObservatoryIndex,
  FeaturedArticles,
  OriginSection,
} from '@/components/home'

const FEATURED_COUNT = 6

export default function Home() {
  const articles = getSortedArticles()
    .slice(0, FEATURED_COUNT)
    .map((article) => ({
      title: article.title,
      date: article.date,
      slug: article.slug,
      tags: article.tags,
    }))

  return (
    <HomeShell>
      <HeroSection />
      <ObservatoryIndex />
      <FeaturedArticles articles={articles} />
      <OriginSection />
    </HomeShell>
  )
}
