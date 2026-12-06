import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { CosmicBackdrop } from '../cosmic-backdrop'

describe('CosmicBackdrop', () => {
  it('should be hidden from assistive technology and ignore pointer events', () => {
    const { container } = render(<CosmicBackdrop />)
    const backdrop = container.firstChild
    expect(backdrop).toHaveAttribute('aria-hidden', 'true')
    expect(backdrop).toHaveClass('pointer-events-none', 'fixed', '-z-10')
  })

  it('should render a deterministic star field', () => {
    const first = render(<CosmicBackdrop />).container.innerHTML
    const second = render(<CosmicBackdrop />).container.innerHTML
    expect(first).toBe(second)
  })

  it('should make only some stars twinkle', () => {
    const { container } = render(<CosmicBackdrop />)
    const staticStars = container.querySelectorAll('circle')
    const twinkling = container.querySelectorAll('.animate-twinkle')
    expect(staticStars.length).toBeGreaterThan(100)
    expect(twinkling.length).toBeGreaterThan(0)
    expect(twinkling.length).toBeLessThan(staticStars.length / 2)
  })

  it('should not animate SVG children, which would repaint the whole SVG', () => {
    const { container } = render(<CosmicBackdrop />)
    expect(container.querySelector('svg [class*="animate-"]')).toBeNull()
  })
})

describe('CosmicBackdrop constellations', () => {
  it('should draw four constellations with linked stars', () => {
    const { container } = render(<CosmicBackdrop />)
    const constellations = container.querySelectorAll('[data-constellation]')
    expect(constellations).toHaveLength(4)
    constellations.forEach((constellation) => {
      expect(constellation.querySelectorAll('line').length).toBeGreaterThan(2)
    })
  })

  it('should color stars with the zhu, huang and hollow tones', () => {
    const { container } = render(<CosmicBackdrop />)
    expect(container.querySelector('circle[fill="var(--zhu)"]')).not.toBeNull()
    expect(container.querySelector('circle[fill="var(--huang)"]')).not.toBeNull()
    expect(container.querySelector('circle[stroke="currentColor"]')).not.toBeNull()
  })
})
