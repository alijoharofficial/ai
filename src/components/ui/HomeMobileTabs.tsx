'use client'

import { useState } from 'react'
import Link from 'next/link'
import CaseStudyCarousel from '@/components/ui/CaseStudyCarousel'

interface CaseItem {
  slug: string
  title: string
  industry: string
  service: string
  metrics: Array<{ value: string; label: string }>
  challenge: string
  href: string
}

interface PostItem {
  slug: string
  title: string
  summary?: string
  date?: string
  href: string
}

interface Props {
  caseStudies: CaseItem[]
  posts: PostItem[]
  viewAllCases: string
  viewAllPosts: string
  labelCases: string
  labelInsights: string
  viewAllLabel: string
  viewAllInsightsLabel: string
  readCaseLabel: string
  locale: string
}

export default function HomeMobileTabs({
  caseStudies,
  posts,
  viewAllCases,
  viewAllPosts,
  labelCases,
  labelInsights,
  viewAllLabel,
  viewAllInsightsLabel,
  readCaseLabel,
  locale,
}: Props) {
  const [tab, setTab] = useState<'cases' | 'insights'>('cases')

  // Convert CaseItem[] to the shape CaseStudyCarousel expects (CaseStudy interface)
  const carouselItems = caseStudies.map(cs => ({
    slug: cs.slug,
    title: cs.title,
    industry: cs.industry,
    service: cs.service,
    metrics: cs.metrics,
    challenge: cs.challenge,
    published: true,
    featured: true,
    order: 0,
    approach: [] as string[],
    results: [] as string[],
    stack: [] as string[],
  }))

  return (
    <div>
      {/* Tab bar */}
      <div className="flex gap-1 p-1 bg-[var(--surface-2)] rounded-xl mb-6 w-fit">
        <button
          onClick={() => setTab('cases')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            tab === 'cases'
              ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
              : 'text-[var(--text-muted)] hover:text-[var(--text)]'
          }`}
        >
          {labelCases}
        </button>
        <button
          onClick={() => setTab('insights')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            tab === 'insights'
              ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
              : 'text-[var(--text-muted)] hover:text-[var(--text)]'
          }`}
        >
          {labelInsights}
        </button>
      </div>

      {/* Case studies tab — carousel showing all featured */}
      {tab === 'cases' && (
        <div>
          <CaseStudyCarousel
            items={carouselItems as Parameters<typeof CaseStudyCarousel>[0]['items']}
            locale={locale}
            readCaseLabel={readCaseLabel}
          />
          <Link
            href={viewAllCases}
            className="inline-block mt-5 text-sm font-medium text-[var(--accent)] hover:underline"
          >
            {viewAllLabel} →
          </Link>
        </div>
      )}

      {/* Insights tab */}
      {tab === 'insights' && (
        <div>
          <div className="flex flex-col gap-3">
            {posts.map(p => (
              <Link
                key={p.slug}
                href={p.href}
                className="group flex flex-col gap-1 p-4 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--accent)]/40 transition-colors"
              >
                <span className="font-semibold text-sm text-[var(--text)] group-hover:text-[var(--accent)] transition-colors line-clamp-2">
                  {p.title}
                </span>
                {p.summary && (
                  <span className="text-xs text-[var(--text-muted)] line-clamp-2">{p.summary}</span>
                )}
                {p.date && (
                  <span className="text-[10px] text-[var(--text-muted)]">{p.date}</span>
                )}
              </Link>
            ))}
          </div>
          <Link
            href={viewAllPosts}
            className="inline-block mt-5 text-sm font-medium text-[var(--accent)] hover:underline"
          >
            {viewAllInsightsLabel} →
          </Link>
        </div>
      )}
    </div>
  )
}
