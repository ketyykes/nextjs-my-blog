'use client'

import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CelestialIcon } from '@/components/icons'

interface PortfolioCardProps {
  cardHead: string
  cardContent: string
  cardImageSrc: string
  webSrc: string
}

export function PortfolioCard({
  cardHead,
  cardContent,
  cardImageSrc,
  webSrc,
}: PortfolioCardProps) {
  return (
    <Card className="group h-fit overflow-hidden border-gold/15 bg-card/70 transition-[border-color,translate,box-shadow] duration-500 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_12px_40px_-16px_var(--color-gold)]">
      <CardHeader className="pb-2">
        <CardTitle className="text-center font-serif text-lg tracking-wide">
          {cardHead}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="overflow-hidden rounded-md">
          <Image
            src={cardImageSrc}
            alt={cardHead}
            width={400}
            height={300}
            className="w-full rounded-md transition-transform duration-700 group-hover:scale-[1.03]"
            unoptimized
          />
        </div>
        <p className="text-sm text-muted-foreground">{cardContent}</p>
        {webSrc && (
          <Button
            variant="outline"
            className="w-full cursor-pointer border-gold/40 bg-transparent transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-primary-foreground dark:bg-transparent dark:hover:bg-gold"
            onClick={() => window.open(webSrc, '_blank')}
          >
            <CelestialIcon name="arrow-up-right" className="mr-2 size-4" />
            點我觀看
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
