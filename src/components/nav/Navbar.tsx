'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import ThemeToggle from '@/components/ui/ThemeToggle'
import LanguageSwitcher from '@/components/ui/LanguageSwitcher'

const NAV_LINKS = [
  { label: 'Services',      href: '#services' },
  { label: 'Results',       href: '#results' },
  { label: 'AI Automation', href: '#automation' },
  { label: 'About',         href: '#about' },
  { label: 'Blog',          href: '/blogs' },
]

export default function Navbar({ locale }: { locale: string }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const blogHref = locale === 'en' ? '/blogs' : `/${locale}/blogs`

  return (
    <nav
      id="nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[var(--nav-bg)]/90 backdrop-blur-md border-b border-[var(--nav-border)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={locale === 'en' ? '/' : `/${locale}`} className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center text-white font-bold text-sm">
              AJ
            </span>
            <span className="font-bold text-[var(--text)] hidden sm:block">Ali Johar</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(link => (
              <a
                key={link.label}
                href={link.href.startsWith('#') ? link.href : (link.href === '/blogs' ? blogHref : link.href)}
                className="text-sm text-[var(--t2)] hover:text-[var(--text)] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LanguageSwitcher />
            <a
              href="#booking"
              className="hidden sm:flex items-center gap-1 px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-h)] text-white text-sm font-medium transition-colors"
            >
              Free Consultation
            </a>
            {/* Mobile hamburger */}
            <button
              className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              <span className={`block w-5 h-0.5 bg-[var(--text)] transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-[var(--text)] transition-all ${open ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-[var(--text)] transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-[var(--border)] py-4 flex flex-col gap-4">
            {NAV_LINKS.map(link => (
              <a
                key={link.label}
                href={link.href.startsWith('#') ? link.href : (link.href === '/blogs' ? blogHref : link.href)}
                className="text-sm text-[var(--text)] py-1"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#booking"
              className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium text-center"
              onClick={() => setOpen(false)}
            >
              Free Consultation
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
