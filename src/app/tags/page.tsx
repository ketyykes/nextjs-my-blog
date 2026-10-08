import Link from 'next/link'
import { cn } from '@/lib/utils'
import { CelestialIcon } from '@/components/icons'
import { PageHeader } from '@/components/layout'
import { getAllTagsWithCount, tagToSlug } from '@/lib/tags'

export const metadata = {
  title: '標籤',
  description: '所有文章標籤總覽',
}

/** 依文章數決定星等：文章越多，星星越大越亮 */
function getMagnitudeClass(count: number) {
  if (count >= 10) {
    return 'size-4 opacity-100 drop-shadow-[0_0_6px_var(--color-gold)]'
  }
  if (count >= 4) {
    return 'size-3 opacity-80'
  }
  return 'size-2.5 opacity-50'
}

export default function TagsPage() {
  const tags = getAllTagsWithCount()

  return (
    <div className="container mx-auto px-4 pb-16">
      <PageHeader
        latin="STELLAE"
        title="標籤總覽"
        icon="star"
        description={`${tags.length} 顆星，依文章數標示星等`}
      />
      <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3">
        {tags.map(({ tag, count }) => (
          <Link
            key={tag}
            href={`/tags/${tagToSlug(tag)}`}
            className="group inline-flex items-center gap-2 rounded-full border border-gold/25 bg-card/60 px-4 py-2 text-sm transition-colors duration-300 hover:border-gold hover:bg-gold/10 hover:text-gold"
          >
            <CelestialIcon
              name="star"
              className={cn(
                'text-gold transition-transform duration-500 group-hover:rotate-45',
                getMagnitudeClass(count)
              )}
            />
            {tag}{' '}
            <span className="font-mono text-xs text-muted-foreground">
              ({count})
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
