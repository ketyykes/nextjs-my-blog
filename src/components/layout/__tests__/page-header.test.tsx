import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PageHeader } from '../page-header'

describe('PageHeader', () => {
  it('should render the title as the page h1', () => {
    render(<PageHeader latin="MERCURIUS" title="技術文章" icon="mercury" />)
    expect(
      screen.getByRole('heading', { level: 1, name: '技術文章' })
    ).toBeInTheDocument()
  })

  it('should render the latin label', () => {
    render(<PageHeader latin="SATURNUS" title="作品集" icon="saturn" />)
    expect(screen.getByText('SATURNUS')).toBeInTheDocument()
  })

  it('should render the description when provided', () => {
    render(
      <PageHeader
        latin="LUNA"
        title="攝影集"
        icon="moon"
        description="共 3 篇文章"
      />
    )
    expect(screen.getByText('共 3 篇文章')).toHaveClass('text-muted-foreground')
  })

  it('should omit the description when not provided', () => {
    const { container } = render(
      <PageHeader latin="SOL" title="關於我" icon="sun" />
    )
    expect(container.querySelectorAll('p')).toHaveLength(1)
  })

  it('should hide decorative glyphs from assistive technology', () => {
    const { container } = render(
      <PageHeader latin="STELLAE" title="標籤總覽" icon="star" />
    )
    container.querySelectorAll('svg').forEach((svg) => {
      expect(svg).toHaveAttribute('aria-hidden', 'true')
    })
  })
})
