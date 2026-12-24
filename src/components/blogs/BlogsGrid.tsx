'use client'

import { useState } from 'react'

interface Post {
  id: string
  title: string
  summary?: string
  date?: string
  tags?: string[]
  type?: string
}

interface Labels {
  catAll: string
  catBlog: string
  catArticle: string
  readMore: string
  empty: {
    title: string
    sub: string
    caseStudiesLink: string
    contactLink: string
  }
}

const TABS = [
  { key: 'all',     labelKey: 'catAll' },
  { key: 'blog',    labelKey: 'catBlog' },
  { key: 'article', labelKey: 'catArticle' },
] as const

export default function BlogsGrid({
  posts,
  locale,
  labels,
}: {
  posts: Post[]
  locale: string
  labels: Labels
}) {
  const [tab, setTab] = useState<string>('all')

  const visible = tab === 'all' ? posts : posts.filter(p => p.type === tab)

  const csHref      = locale === 'en' ? '/case-studies' : `/${locale}/case-studies`
  const contactHref = locale === 'en' ? '/#booking'     : `/${locale}/#booking`

  return (
    <div>
      {/* Type tabs */}
      <div className="flex gap-2 mb-10 flex-wrap">
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              tab === t.key
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]'
                : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--accent)]/50 hover:text-[var(--text)]'
            }`}
          >
            {labels[t.labelKey as keyof Labels] as string}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="py-20 text-center space-y-5">
          <p className="text-[var(--text)] font-semibold text-lg">{labels.empty.title}</p>
          <p className="text-sm text-[var(--text-muted)] max-w-sm mx-auto leading-relaxed">
            {labels.empty.sub}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={csHref}
              className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-sm hover:bg-[var(--accent-hover)] transition-colors"
            >
              {labels.empty.caseStudiesLink} →
            </a>
            <a
              href={contactHref}
              className="px-5 py-2.5 rounded-xl border border-[var(--border)] text-[var(--text-muted)] font-semibold text-sm hover:border-[var(--accent)]/50 hover:text-[var(--text)] transition-colors"
            >
              {labels.empty.contactLink}
            </a>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {visible.map(post => {
            const href = locale === 'en' ? `/blogs/${post.id}` : `/${locale}/blogs/${post.id}`
            return (
              <a
                key={post.id}
                href={href}
                className="group block p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--accent)]/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {post.type && (
                        <span className="inline-block px-2 py-0.5 rounded-md bg-[var(--accent)]/10 text-[var(--accent)] text-xs font-medium capitalize">
                          {post.type}
                        </span>
                      )}
                      {post.tags?.[0] && (
                        <span className="inline-block px-2 py-0.5 rounded-md bg-[var(--border)]/60 text-[var(--text-muted)] text-xs font-medium">
                          {post.tags[0]}
                        </span>
                      )}
                    </div>
                    <h2 className="text-xl font-bold text-[var(--text)] mb-2 group-hover:text-[var(--accent)] transition-colors">
                      {post.title}
                    </h2>
                    {post.summary && (
                      <p className="text-sm text-[var(--text-muted)] line-clamp-2">{post.summary}</p>
                    )}
                  </div>
                  <span className="text-[var(--accent)] text-lg flex-shrink-0 mt-1">→</span>
                </div>
                {post.date && (
                  <div className="mt-3 text-xs text-[var(--text-muted)]">{post.date}</div>
                )}
              </a>
            )
          })}
        </div>
      )}
    </div>
  )
}
