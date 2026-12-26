'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import StatusBadge from '../_components/StatusBadge'

interface Post { id: string; title: string; date?: string; type?: string; status?: string; featured?: boolean }

export default function InsightsListPage() {
  const [items, setItems]  = useState<Post[]>([])
  const [loading, setLoad] = useState(true)
  const [deleting, setDel] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/admin/posts', { credentials: 'same-origin' })
      .then(r => r.ok ? r.json() : [])
      .then(setItems)
      .finally(() => setLoad(false))
  }, [])

  async function del(id: string) {
    if (!confirm('Delete this insight?')) return
    setDel(id)
    const res = await fetch(`/api/admin/posts/${id}`, { method: 'DELETE', credentials: 'same-origin' })
    if (res.ok) setItems(prev => prev.filter(i => i.id !== id))
    else alert('Delete failed')
    setDel(null)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-[var(--text)]">Insights</h1>
        <Link href="/admin/insights/new" className="px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-sm font-medium transition-colors">
          + New Insight
        </Link>
      </div>

      {loading ? (
        <div className="text-[var(--text-muted)] py-16 text-center">Loading…</div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 border border-[var(--border)] rounded-xl">
          <p className="text-[var(--text-muted)] mb-4">No insights in KV yet.</p>
          <Link href="/admin/insights/new" className="text-[var(--accent)] text-sm hover:underline">Create the first one →</Link>
        </div>
      ) : (
        <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl divide-y divide-[var(--border)]">
          {items.map(item => (
            <div key={item.id} className="flex items-center gap-4 px-5 py-3">
              <div className="flex-1 min-w-0">
                <div className="font-medium text-[var(--text)] truncate">{item.title}</div>
                <div className="text-xs text-[var(--text-muted)] mt-0.5">{item.date}{item.type ? ` · ${item.type}` : ''}</div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <StatusBadge status={item.status} />
                {item.featured && <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--accent-soft)] text-[var(--accent)]">Featured</span>}
                <Link href={`/admin/insights/${item.id}`} className="px-3 py-1.5 rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] text-xs font-medium transition-colors">
                  Edit
                </Link>
                <button
                  onClick={() => del(item.id)}
                  disabled={deleting === item.id}
                  className="px-3 py-1.5 rounded-lg border border-red-500/30 text-red-400 hover:text-red-600 text-xs font-medium transition-colors disabled:opacity-50"
                >
                  {deleting === item.id ? '…' : 'Delete'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
