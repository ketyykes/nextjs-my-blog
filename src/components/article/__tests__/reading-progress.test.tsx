import { describe, it, expect, beforeEach } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { ReadingProgress } from '../reading-progress'

function setScrollMetrics(scrollY: number) {
  Object.defineProperty(window, 'scrollY', { value: scrollY, writable: true })
  Object.defineProperty(window, 'innerHeight', { value: 1000, writable: true })
  Object.defineProperty(document.documentElement, 'scrollHeight', {
    value: 3000,
    configurable: true,
  })
}

const nextFrame = () =>
  new Promise((resolve) => requestAnimationFrame(() => resolve(null)))

describe('ReadingProgress', () => {
  beforeEach(() => {
    setScrollMetrics(0)
  })

  it('should start empty at the top of the page', () => {
    const { container } = render(<ReadingProgress />)
    const bar = container.querySelector('.origin-left') as HTMLElement
    expect(bar.style.transform).toBe('scaleX(0)')
  })

  it('should follow the scroll position', async () => {
    const { container } = render(<ReadingProgress />)
    const bar = container.querySelector('.origin-left') as HTMLElement

    setScrollMetrics(1000)
    fireEvent.scroll(window)
    await nextFrame()

    expect(bar.style.transform).toBe('scaleX(0.5)')
  })

  it('should be hidden from assistive technology', () => {
    const { container } = render(<ReadingProgress />)
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true')
  })
})
