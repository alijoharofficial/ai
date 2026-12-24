'use client'

import { useState } from 'react'
import Link from 'next/link'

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

interface InsightsGridProps {
  posts: Post[]
  locale: string
  labels: {
    catAll: string
    catBlog: string
    catArticle: string
    badgeBlog: string
    badgeArticle: string
    readMore: string
    empty: string
  }
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return ''
  try {
    return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
  } catch { return dateStr }
}

export default function InsightsGrid({ posts, locale, labels }: InsightsGridProps) {
  const [filter, setFilter] = useState<'all' | 'blog' | 'article'>('all')

  const filters = [
    { key: 'all' as const,     label: labels.catAll },
    { key: 'blog' as const,    label: labels.catBlog },
    { key: 'article' as const, label: labels.catArticle },
  ]

  const visible = filter === 'all' ? posts : posts.filter(p => p.type === filter)

  return (
    <>
      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-8">
        {filters.map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              filter === f.key
                ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-contrast)]'
                : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-[var(--text-muted)] text-center py-16">{labels.empty}</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map(post => {
            const href = locale === 'en'
              ? `/insights/${post.slug}`
              : `/${locale}/insights/${post.slug}`
            const badgeClass = post.type === 'article'
              ? 'bg-[var(--badge-article)] text-[var(--badge-article-t)]'
              : 'bg-[var(--badge-insight)] text-[var(--badge-insight-t)]'
            const badge = post.type === 'article' ? labels.badgeArticle : labels.badgeBlog

            return (
              <Link
                key={post.id}
                href={href}
                className="card-lift group flex flex-col bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6 hover:border-[var(--accent)]/30 transition-colors"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className={`inline-block px-2 py-0.5 rounded-md text-xs font-semibold ${badgeClass}`}>
                    {badge}
                  </span>
                  {post.read_time && (
                    <span className="text-xs text-[var(--text-muted)]">{post.read_time} min</span>
                  )}
                </div>
                <h3 className="font-semibold text-[var(--text)] mb-3 leading-snug group-hover:text-[var(--accent)] transition-colors flex-1">
                  {post.title}
                </h3>
                {post.summary && (
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed line-clamp-2 mb-4">
                    {post.summary}
                  </p>
                )}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-[var(--border)]">
                  <span className="text-xs text-[var(--text-muted)]">{formatDate(post.date)}</span>
                  <span className="text-xs text-[var(--accent)] font-medium">{labels.readMore} →</span>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </>
  )
}
