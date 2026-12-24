'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import ThemeToggle from '@/components/ui/ThemeToggle'
import LanguageSwitcher from '@/components/nav/LanguageSwitcher'

export default function Navbar({ locale }: { locale: string }) {
  const t       = useTranslations('nav')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const blogHref      = locale === 'en' ? '/blogs'          : `/${locale}/blogs`
  const caseHref      = locale === 'en' ? '/case-studies'   : `/${locale}/case-studies`

  const NAV_LINKS = [
    { label: t('services'),     href: '#services' },
    { label: t('results'),      href: '#results' },
    { label: t('caseStudies'),  href: caseHref },
    { label: t('about'),        href: '#about' },
    { label: t('blog'),         href: blogHref },
  ]

  return (
    <nav
      id="nav"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[var(--nav-bg)]/90 backdrop-blur-md border-b border-[var(--nav-border)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={locale === 'en' ? '/' : `/${locale}`} className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center text-[var(--accent-contrast)] font-bold text-sm">
              AJ
            </span>
            <span className="font-bold text-[var(--text)] hidden sm:block font-serif">{t('brand')}</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(link => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] link-underline transition-colors"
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
              className="hidden sm:flex items-center gap-1 px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-sm font-semibold transition-colors"
            >
              {t('cta')}
            </a>
            {/* Mobile hamburger */}
            <button
              className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
              onClick={() => setOpen(!open)}
              aria-label={open ? t('close') : t('menu')}
              aria-expanded={open}
            >
              <span className={`block w-5 h-0.5 bg-[var(--text)] transition-all duration-200 ${open ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-[var(--text)] transition-all duration-200 ${open ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-[var(--text)] transition-all duration-200 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--nav-bg)] px-5 py-4 space-y-1">
          {NAV_LINKS.map(link => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm text-[var(--text-muted)] hover:text-[var(--accent)] border-b border-[var(--border)] last:border-0 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setOpen(false)}
            className="block mt-4 px-4 py-3 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-sm font-semibold text-center transition-colors"
          >
            {t('cta')}
          </a>
        </div>
      )}
    </nav>
  )
}
