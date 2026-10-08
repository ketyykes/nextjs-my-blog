import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ScrambleTitle } from '../scramble-title'

describe('ScrambleTitle', () => {
  it('should expose the full title as the heading accessible name', () => {
    render(<ScrambleTitle text="水土曜來了" />)
    expect(
      screen.getByRole('heading', { level: 1, name: '水土曜來了' })
    ).toBeInTheDocument()
  })

  it('should hide the per-character spans from assistive technology', () => {
    const { container } = render(<ScrambleTitle text="水土曜來了" />)
    const characters = container.querySelectorAll('h1 > span')
    expect(characters).toHaveLength(5)
    for (const character of characters) {
      expect(character).toHaveAttribute('aria-hidden', 'true')
    }
  })
})
