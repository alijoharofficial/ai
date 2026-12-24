'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { CaseStudy } from '@/app/[locale]/case-studies/page'

interface Labels {
  filterAll: string
  filterPaidMedia: string
  filterAutomation: string
  filterWebContent: string
  readMore: string
  industry: string
  service: string
  challengeLabel: string
}

const SERVICE_COLORS: Record<string, string> = {
  'paid-media':  'bg-[var(--accent-soft)] text-[var(--accent)]',
  'automation':  'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  'web-content': 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
}

const FILTERS = [
  { key: 'all',         labelKey: 'filterAll' },
  { key: 'paid-media',  labelKey: 'filterPaidMedia' },
  { key: 'automation',  labelKey: 'filterAutomation' },
  { key: 'web-content', labelKey: 'filterWebContent' },
] as const

export default function CaseStudiesGrid({
  cases,
  locale,
  labels,
}: {
  cases: CaseStudy[]
  locale: string
  labels: Labels
}) {
  const [filter, setFilter] = useState<string>('all')

  const visible = filter === 'all' ? cases : cases.filter(c => c.service === filter)

  return (
    <div>
      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-10">
        {FILTERS.map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              filter === f.key
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]'
                : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--accent)]/50 hover:text-[var(--text)]'
            }`}
          >
            {labels[f.labelKey as keyof Labels]}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((c, i) => {
          const href = locale === 'en' ? `/case-studies/${c.slug}` : `/${locale}/case-studies/${c.slug}`
          const badgeCls = SERVICE_COLORS[c.service] ?? SERVICE_COLORS['paid-media']
          return (
            <Link
              key={c.slug}
              href={href}
              className="group flex flex-col p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--accent)]/40 hover:-translate-y-1 transition-all"
            >
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[var(--border)]/60 text-[var(--text-muted)]">
                  {c.industry}
                </span>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${badgeCls}`}>
                  {c.service.replace(/-/g, ' ')}
                </span>
              </div>

              <h3 className="font-serif font-bold text-[var(--text)] mb-3 leading-snug group-hover:text-[var(--accent)] transition-colors">
                {c.title}
              </h3>

              <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-4 flex-1 line-clamp-3">
                {c.challenge}
              </p>

              {c.metrics.length > 0 && (
                <div className="grid grid-cols-2 gap-3 mt-2 mb-4">
                  {c.metrics.slice(0, 2).map((m, mi) => (
                    <div key={mi} className="bg-[var(--accent-soft)] rounded-xl p-3 text-center">
                      <div className="font-serif font-bold text-[var(--accent)] text-lg leading-none">{m.value}</div>
                      <div className="text-[10px] text-[var(--text-muted)] mt-1 leading-tight">{m.label}</div>
                    </div>
                  ))}
                </div>
              )}

              <span className="mt-auto text-sm font-medium text-[var(--accent)] group-hover:underline">
                {labels.readMore} →
              </span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
