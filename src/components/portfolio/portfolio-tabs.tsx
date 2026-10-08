'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PortfolioCard } from './portfolio-card'
import portfolioData from '@/data/portfolio.json'

/** 分頁標籤：拉丁字體、啟用時金色文字與底線 */
const TRIGGER_CLASS =
  'cursor-pointer font-display text-xs tracking-[0.25em] after:bg-gold data-[state=active]:text-gold dark:data-[state=active]:text-gold'

export function PortfolioTabs() {
  return (
    <Tabs defaultValue="frontend" className="w-full">
      <TabsList
        variant="line"
        className="mx-auto flex h-11 w-full max-w-md border-b border-gold/20"
      >
        <TabsTrigger value="frontend" className={TRIGGER_CLASS}>
          Front-end
        </TabsTrigger>
        <TabsTrigger value="backend" className={TRIGGER_CLASS}>
          Backend
        </TabsTrigger>
        <TabsTrigger value="other" className={TRIGGER_CLASS}>
          Other
        </TabsTrigger>
      </TabsList>
      <TabsContent value="frontend" className="mt-10">
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4">
          {portfolioData.frontEndCardArray.map((item) => (
            <div key={item.id} className="mb-6 break-inside-avoid">
              <PortfolioCard {...item} />
            </div>
          ))}
        </div>
      </TabsContent>
      <TabsContent value="backend" className="mt-10">
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4">
          {portfolioData.backEndCardArray.map((item) => (
            <div key={item.id} className="mb-6 break-inside-avoid">
              <PortfolioCard {...item} />
            </div>
          ))}
        </div>
      </TabsContent>
      <TabsContent value="other" className="mt-10">
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4">
          {portfolioData.otherCardArray.map((item) => (
            <div key={item.id} className="mb-6 break-inside-avoid">
              <PortfolioCard {...item} />
            </div>
          ))}
        </div>
      </TabsContent>
    </Tabs>
  )
}
