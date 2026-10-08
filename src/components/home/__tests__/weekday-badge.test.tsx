import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { WeekdayBadge } from '../weekday-badge'

describe('WeekdayBadge', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('should celebrate on Wednesday', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 9, 7)) // 2026-10-07 星期三
    render(<WeekdayBadge />)
    expect(screen.getByText('今天是水曜日')).toBeInTheDocument()
    expect(screen.getByText('水曜來了！')).toBeInTheDocument()
  })

  it('should celebrate on Saturday', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 9, 10)) // 2026-10-10 星期六
    render(<WeekdayBadge />)
    expect(screen.getByText('今天是土曜日')).toBeInTheDocument()
    expect(screen.getByText('土曜來了！')).toBeInTheDocument()
  })

  it('should count down to the nearest Saturday from Thursday', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 9, 8)) // 2026-10-08 星期四
    render(<WeekdayBadge />)
    expect(screen.getByText('今天是木曜日')).toBeInTheDocument()
    expect(screen.getByText('距離土曜日還有 2 天')).toBeInTheDocument()
  })

  it('should count down to the nearest Wednesday from Sunday', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 9, 11)) // 2026-10-11 星期日
    render(<WeekdayBadge />)
    expect(screen.getByText('今天是日曜日')).toBeInTheDocument()
    expect(screen.getByText('距離水曜日還有 3 天')).toBeInTheDocument()
  })
})
