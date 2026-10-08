import { PortfolioTabs } from '@/components/portfolio'
import { PageHeader } from '@/components/layout'

export default function PortfolioPage() {
  return (
    <div className="container mx-auto px-4 pb-16">
      <PageHeader
        latin="SATURNUS"
        title="作品集"
        icon="saturn"
        description="土星象徵磨練：一次次動手實作留下的軌跡"
      />
      <PortfolioTabs />
    </div>
  )
}
