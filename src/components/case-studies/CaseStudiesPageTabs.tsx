'use client'

import { useEffect, useState } from 'react'
import CaseStudiesGrid from './CaseStudiesGrid'
import InsightsGrid from './InsightsGrid'

interface CaseStudy {
  slug: string
  title: string
  industry: string
  service: string
  challenge: string
  approach: string[]
  results: string[]
  metrics: Array<{ value: string; label: string }>
  stack: string[]
  order: number
  published: boolean
  featured: boolean
}

interface Post {
  id: string
  title: string
  slug: string
  type?: string
  date?: string
  summary?: string
  read_time?: number
  tags?: string[]
  status?: string
}

interface CaseStudiesPageTabsProps {
  cases: CaseStudy[]
  posts: Post[]
  locale: string
  caseLabels: {
    filterAll: string
    filterPaidMedia: string
    filterAutomation: string
    filterWebContent: string
    readMore: string
    industry: string
    service: string
    challengeLabel: string
  }
  insightLabels: {
    catAll: string
    catBlog: string
    catArticle: string
    badgeBlog: string
    badgeArticle: string
    readMore: string
    empty: string
  }
  tabCaseStudies: string
  tabInsights: string
}

export default function CaseStudiesPageTabs({
  cases,
  posts,
  locale,
  caseLabels,
  insightLabels,
  tabCaseStudies,
  tabInsights,
}: CaseStudiesPageTabsProps) {
  const [tab, setTab] = useState<'cases' | 'insights'>('cases')

  useEffect(() => {
    // Set initial tab from hash
    const setFromHash = () => {
      setTab(window.location.hash === '#insights' ? 'insights' : 'cases')
    }
    setFromHash()

    // React to back/forward navigation changing the hash
    window.addEventListener('hashchange', setFromHash)
    return () => window.removeEventListener('hashchange', setFromHash)
  }, [])

  const handleTabClick = (next: 'cases' | 'insights') => {
    setTab(next)
    history.replaceState(null, '', window.location.pathname + (next === 'insights' ? '#insights' : ''))
  }

  return (
    <>
      {/* Invisible scroll anchor so #insights deep-links land below the sticky header */}
      <div id="insights-anchor" style={{ scrollMarginTop: '88px' }} />

      {/* Tab bar — static flow, never fixed/absolute */}
      <div
        role="tablist"
        className="flex gap-1 p-1 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] mb-10 w-fit"
      >
        <button
          role="tab"
          aria-selected={tab === 'cases'}
          onClick={() => handleTabClick('cases')}
          className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
            tab === 'cases'
              ? 'bg-[var(--tab-active-bg)] text-[var(--text)] shadow-sm'
              : 'text-[var(--text-muted)] hover:text-[var(--text)]'
          }`}
        >
          {tabCaseStudies}
        </button>
        <button
          role="tab"
          aria-selected={tab === 'insights'}
          onClick={() => handleTabClick('insights')}
          className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
            tab === 'insights'
              ? 'bg-[var(--tab-active-bg)] text-[var(--text)] shadow-sm'
              : 'text-[var(--text-muted)] hover:text-[var(--text)]'
          }`}
        >
          {tabInsights}
        </button>
      </div>

      {tab === 'cases' ? (
        <CaseStudiesGrid cases={cases} locale={locale} labels={caseLabels} />
      ) : (
        <InsightsGrid posts={posts} locale={locale} labels={insightLabels} />
      )}
    </>
  )
}
