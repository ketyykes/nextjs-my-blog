'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/shared/theme-toggle'
import { SearchCommand } from '@/components/search'
import { BrandMark, CelestialIcon } from '@/components/icons'
import { SealMark } from './seal-mark'

const navLinks = [
  { href: '/', label: '首頁' },
  { href: '/portfolio', label: '作品集' },
  { href: '/about', label: '關於我' },
  { href: '/tech-page', label: '技術文章' },
  { href: '/photo', label: '攝影集' },
  { href: '/tags', label: '標籤' },
]

/** 目前路徑是否屬於這個導覽項目：子頁面（例如 /tech-page/某篇文章）也算 */
function isLinkActive(pathname: string, href: string) {
  if (pathname === href) {
    return true
  }
  return href !== '/' && pathname.startsWith(`${href}/`)
}

/**
 * 判斷捲動方向的最小位移（px）
 *
 * 首頁的 Lenis 平滑捲動收尾時每幀只移動 0～1px，
 * 若逐幀比較會把「沒動」誤判成往上捲，讓導覽列忽隱忽現。
 */
const SCROLL_DIRECTION_THRESHOLD = 8

interface NavbarProps {
  articles?: Array<{ title: string; slug: string; date: string }>
}

export function Navbar({ articles }: NavbarProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [isAtTop, setIsAtTop] = useState(true)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  // 使用 ref 追蹤 scroll 狀態，避免不必要的重新渲染
  const lastScrollY = useRef(0)
  const ticking = useRef(false)

  const updateNavbarVisibility = useCallback(() => {
    const currentScrollY = window.scrollY

    setIsAtTop(currentScrollY < 50)

    if (isMobileMenuOpen) {
      ticking.current = false
      return
    }

    const delta = currentScrollY - lastScrollY.current

    // 位移未達門檻時不更新基準點，讓緩慢捲動累積到門檻後再判斷方向
    if (currentScrollY >= 50 && Math.abs(delta) < SCROLL_DIRECTION_THRESHOLD) {
      ticking.current = false
      return
    }

    if (currentScrollY < 50) {
      setIsVisible(true)
    } else if (delta > 0) {
      setIsVisible(false)
    } else {
      setIsVisible(true)
    }

    lastScrollY.current = currentScrollY
    ticking.current = false
  }, [isMobileMenuOpen])

  useEffect(() => {
    const handleScroll = () => {
      // 使用 requestAnimationFrame 節流
      if (!ticking.current) {
        requestAnimationFrame(updateNavbarVisibility)
        ticking.current = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [updateNavbarVisibility])

  // 首頁頂端讓星空 Hero 透出，捲動後才顯示毛玻璃底
  const isTransparent = pathname === '/' && isAtTop && !isMobileMenuOpen

  return (
    <nav
      className={cn(
        'fixed left-0 right-0 top-0 z-50 border-b transition-[translate,background-color,border-color] duration-500',
        isTransparent
          ? 'border-transparent bg-transparent'
          : 'border-border/60 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60',
        isVisible ? 'translate-y-0' : '-translate-y-full'
      )}
    >
      {/* 底部細線（捲動後出現） */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border to-transparent transition-opacity duration-500',
          isTransparent ? 'opacity-0' : 'opacity-100'
        )}
      />

      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2 font-serif text-xl font-bold tracking-wide text-primary"
        >
          <BrandMark
            draw
            className="text-huang transition-transform duration-700 group-hover:rotate-[8deg]"
          />
          水土曜來了
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => {
            const isActive = isLinkActive(pathname, link.href)

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative text-sm font-medium tracking-wide transition-colors hover:text-primary',
                  'after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-center after:scale-x-0 after:bg-zhu/70 after:transition-transform after:duration-300 hover:after:scale-x-100',
                  isActive ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-3.5 left-[calc(50%-4px)] text-zhu duration-500 animate-in fade-in-0 zoom-in-0"
                  >
                    <SealMark className="size-2" />
                  </span>
                )}
              </Link>
            )
          })}
          <a
            href="https://note.wedsatcoming.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-0.5 text-sm font-medium tracking-wide text-muted-foreground transition-colors hover:text-primary"
          >
            筆記站
            <CelestialIcon
              name="arrow-up-right"
              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
          {articles && <SearchCommand articles={articles} />}
          <ThemeToggle />
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            aria-label={isMobileMenuOpen ? '關閉選單' : '開啟選單'}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <CelestialIcon name="close" className="size-5" />
            ) : (
              <CelestialIcon name="menu" className="size-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="border-t bg-background duration-200 animate-in fade-in-0 slide-in-from-top-2 md:hidden">
          <div className="container mx-auto px-4 py-4">
            {navLinks.map((link, index) => (
              <div
                key={link.href}
                className="duration-300 animate-in fill-mode-both fade-in-0 slide-in-from-left-3"
                style={{ animationDelay: `${index * 40}ms` }}
              >
                <Link
                  href={link.href}
                  className={cn(
                    'flex items-center gap-3 py-2.5 font-serif text-base font-medium transition-colors hover:text-primary',
                    isLinkActive(pathname, link.href)
                      ? 'text-primary'
                      : 'text-muted-foreground'
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <SealMark
                    hollow={!isLinkActive(pathname, link.href)}
                    className={cn(
                      'size-2.5 transition-colors',
                      isLinkActive(pathname, link.href)
                        ? 'text-zhu'
                        : 'text-muted-foreground/50'
                    )}
                  />
                  {link.label}
                </Link>
              </div>
            ))}
            <a
              href="https://note.wedsatcoming.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 py-2.5 font-serif text-base font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <CelestialIcon
                name="arrow-up-right"
                className="size-2.5 text-huang opacity-30"
              />
              筆記站
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
