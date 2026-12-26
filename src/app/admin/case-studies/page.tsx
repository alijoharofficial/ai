'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import StatusBadge from '../_components/StatusBadge'

interface CaseStudy { slug: string; title: string; industry: string; published: boolean; featured: boolean; order: number }

export default function CaseStudiesListPage() {
  const [items, setItems]   = useState<CaseStudy[]>([])
  const [loading, setLoad]  = useState(true)
  const [deleting, setDel]  = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/admin/case-studies', { credentials: 'same-origin' })
      .then(r => r.ok ? r.json() : [])
      .then(setItems)
      .finally(() => setLoad(false))
  }, [])

  async function del(slug: string) {
    if (!confirm(`Delete "${slug}"?`)) return
    setDel(slug)
    const res = await fetch(`/api/admin/case-studies/${slug}`, { method: 'DELETE', credentials: 'same-origin' })
    if (res.ok) setItems(prev => prev.filter(i => i.slug !== slug))
    else alert('Delete failed')
    setDel(null)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-[var(--text)]">Case Studies</h1>
        <Link href="/admin/case-studies/new" className="px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-sm font-medium transition-colors">
          + New Case Study
        </Link>
      </div>

      {loading ? (
        <div className="text-[var(--text-muted)] py-16 text-center">Loading…</div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 border border-[var(--border)] rounded-xl">
          <p className="text-[var(--text-muted)] mb-4">No case studies in KV yet.</p>
          <Link href="/admin/case-studies/new" className="text-[var(--accent)] text-sm hover:underline">Create the first one →</Link>
        </div>
      ) : (
        <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl divide-y divide-[var(--border)]">
          {items.map(item => (
            <div key={item.slug} className="flex items-center gap-4 px-5 py-3">
              <div className="flex-1 min-w-0">
                <div className="font-medium text-[var(--text)] truncate">{item.title}</div>
                <div className="text-xs text-[var(--text-muted)] mt-0.5">{item.slug} · {item.industry}</div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <StatusBadge status={item.published} />
                {item.featured && <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--accent-soft)] text-[var(--accent)]">Featured</span>}
                <Link href={`/admin/case-studies/${item.slug}`} className="px-3 py-1.5 rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] text-xs font-medium transition-colors">
                  Edit
                </Link>
                <button
                  onClick={() => del(item.slug)}
                  disabled={deleting === item.slug}
                  className="px-3 py-1.5 rounded-lg border border-red-500/30 text-red-400 hover:text-red-600 text-xs font-medium transition-colors disabled:opacity-50"
                >
                  {deleting === item.slug ? '…' : 'Delete'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
