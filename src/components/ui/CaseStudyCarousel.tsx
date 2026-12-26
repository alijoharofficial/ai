'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import type { CaseStudy } from '@/lib/types'

const SERVICE_COLORS: Record<string, string> = {
  'paid-media':  'bg-[var(--accent-soft)] text-[var(--accent)]',
  'automation':  'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  'web-content': 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
}

interface Props {
  items: CaseStudy[]
  locale?: string
  readCaseLabel: string
}

function getVisibleCount(width: number): number {
  if (width >= 1024) return 3
  if (width >= 640) return 2
  return 1
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function CaseStudyCarousel({ items, locale = 'en', readCaseLabel }: Props) {
  const t = useTranslations('selectedWork')
  const prefix = locale === 'en' ? '' : `/${locale}`
  const trackRef = useRef<HTMLDivElement>(null)
  const [visibleCount, setVisibleCount] = useState(3)
  const [activeIndex, setActiveIndex] = useState(0)
  const isRTL = locale === 'ar'

  // Dot positions: how many scroll stops
  const dotCount = Math.max(1, items.length - visibleCount + 1)
  const showControls = items.length > visibleCount

  // Update visibleCount on resize
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const update = () => setVisibleCount(getVisibleCount(el.offsetWidth))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Track active dot from scroll position
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const onScroll = () => {
      const cardWidth = el.scrollWidth / items.length
      const scrolled = Math.abs(el.scrollLeft)
      const idx = Math.round(scrolled / cardWidth)
      setActiveIndex(Math.min(idx, dotCount - 1))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [items.length, dotCount])

  const scrollTo = useCallback((index: number) => {
    const el = trackRef.current
    if (!el) return
    const cardWidth = el.scrollWidth / items.length
    const left = cardWidth * index
    el.scrollTo({ left: isRTL ? -left : left, behavior: prefersReducedMotion() ? 'instant' : 'smooth' })
  }, [items.length, isRTL])

  const prev = () => scrollTo(Math.max(0, activeIndex - 1))
  const next = () => scrollTo(Math.min(dotCount - 1, activeIndex + 1))

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') { isRTL ? next() : prev() }
    if (e.key === 'ArrowRight') { isRTL ? prev() : next() }
  }

  // Card width: (100% - gaps) / visibleCount. On mobile (1 visible), show 85% so next card peeks.
  const cardWidthStyle = (): React.CSSProperties => {
    const gap = 24 // px, matches gap-6
    if (visibleCount === 1) {
      return { flexShrink: 0, scrollSnapAlign: 'start', width: 'calc(85%)' }
    }
    return {
      flexShrink: 0,
      scrollSnapAlign: 'start',
      width: `calc((100% - ${gap * (visibleCount - 1)}px) / ${visibleCount})`,
    }
  }

  return (
    <div className="relative">
      {/* Scroll track — overflow-x-scroll here, outer div handles vertical overflow for card lift */}
      <div
        ref={trackRef}
        role="region"
        aria-label={t('carouselLabel')}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        dir={isRTL ? 'rtl' : undefined}
        className="carousel-track flex gap-6 overflow-x-scroll py-2 outline-none focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
        style={{
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none',
          WebkitOverflowScrolling: 'touch',
        } as React.CSSProperties}
      >
        {items.map((study) => {
          const href = `${prefix}/case-studies/${study.slug}`
          const badgeCls = SERVICE_COLORS[study.service] ?? SERVICE_COLORS['paid-media']
          return (
            <Link
              key={study.slug}
              href={href}
              style={cardWidthStyle()}
              className="group flex flex-col p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--accent)]/40 hover:-translate-y-1 transition-all duration-200"
            >
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[var(--border)]/60 text-[var(--text-muted)]">
                  {study.industry}
                </span>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${badgeCls}`}>
                  {study.service.replace(/-/g, ' ')}
                </span>
              </div>
              <h3 className="font-serif font-bold text-[var(--text)] mb-3 leading-snug group-hover:text-[var(--accent)] transition-colors">
                {study.title}
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-4 line-clamp-3 flex-1">
                {study.challenge}
              </p>
              {study.metrics.length > 0 && (
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {study.metrics.slice(0, 2).map((m, i) => (
                    <div key={i} className="bg-[var(--accent-soft)] rounded-xl p-3 text-center">
                      <div className="font-serif font-bold text-[var(--accent)] text-lg leading-none">{m.value}</div>
                      <div className="text-[10px] text-[var(--text-muted)] mt-1 leading-tight">{m.label}</div>
                    </div>
                  ))}
                </div>
              )}
              <span className="mt-auto text-sm font-medium text-[var(--accent)] group-hover:underline">
                {readCaseLabel} →
              </span>
            </Link>
          )
        })}
      </div>

      {/* Controls: arrows + dots */}
      {showControls && (
        <div className="flex items-center justify-between mt-6">
          {/* Dots */}
          <div className="flex gap-2" aria-label="Carousel position">
            {Array.from({ length: dotCount }).map((_, i) => (
              <button
                key={i}
                onClick={() => scrollTo(i)}
                aria-label={t('goToSlide', { index: i + 1 })}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  i === activeIndex
                    ? 'bg-[var(--accent)] w-5'
                    : 'bg-[var(--border)] hover:bg-[var(--text-muted)]'
                }`}
              />
            ))}
          </div>

          {/* Arrow buttons — desktop only */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={prev}
              disabled={activeIndex === 0}
              aria-label={t('prevSlide')}
              className="w-9 h-9 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--accent)] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg
                width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden
                className={isRTL ? 'scale-x-[-1]' : ''}
              >
                <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              onClick={next}
              disabled={activeIndex >= dotCount - 1}
              aria-label={t('nextSlide')}
              className="w-9 h-9 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--accent)] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg
                width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden
                className={isRTL ? 'scale-x-[-1]' : ''}
              >
                <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
