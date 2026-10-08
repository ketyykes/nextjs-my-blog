import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { Footer } from '../footer'

describe('Footer', () => {
  beforeEach(() => {
    // Mock Date to return a consistent year
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2024-06-15'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('should render the footer element', () => {
    render(<Footer />)
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('should display the correct copyright year', () => {
    render(<Footer />)
    expect(screen.getByText(/© 2024/)).toBeInTheDocument()
  })

  it('should display the site name as a link to home', () => {
    render(<Footer />)
    expect(screen.getByRole('link', { name: '水土曜來了' })).toHaveAttribute(
      'href',
      '/'
    )
  })

  it('should display all rights reserved text', () => {
    render(<Footer />)
    expect(screen.getByText(/All rights reserved/)).toBeInTheDocument()
  })

  it('should render internal navigation links', () => {
    render(<Footer />)
    const nav = screen.getByRole('navigation', { name: '頁尾導覽' })

    expect(within(nav).getByRole('link', { name: '技術文章' })).toHaveAttribute('href', '/tech-page')
    expect(within(nav).getByRole('link', { name: '作品集' })).toHaveAttribute('href', '/portfolio')
    expect(within(nav).getByRole('link', { name: '攝影集' })).toHaveAttribute('href', '/photo')
    expect(within(nav).getByRole('link', { name: '關於我' })).toHaveAttribute('href', '/about')
    expect(within(nav).getByRole('link', { name: '標籤' })).toHaveAttribute('href', '/tags')
  })

  it('should open external links in a new tab safely', () => {
    render(<Footer />)
    const notesLink = screen.getByRole('link', { name: '筆記站' })
    const githubLink = screen.getByRole('link', { name: 'GitHub' })

    expect(notesLink).toHaveAttribute('href', 'https://note.wedsatcoming.com')
    expect(githubLink).toHaveAttribute('href', 'https://github.com/ketyykes')
    for (const link of [notesLink, githubLink]) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })

  it('should have border and background styling', () => {
    const { container } = render(<Footer />)
    const footer = container.querySelector('footer')
    expect(footer).toHaveClass('border-t')
    expect(footer).toHaveClass('bg-background')
  })

  it('should update year when date changes', () => {
    vi.setSystemTime(new Date('2025-01-01'))
    render(<Footer />)
    expect(screen.getByText(/© 2025/)).toBeInTheDocument()
  })
})
