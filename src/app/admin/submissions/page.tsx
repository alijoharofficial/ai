'use client'

import { useState, useEffect } from 'react'

interface Submission {
  id: string
  name: string
  email: string
  company?: string
  website?: string
  service?: string
  budget?: string
  preferredContact?: string
  phone?: string
  message: string
  locale?: string
  createdAt: string
  read?: boolean
}

export default function SubmissionsPage() {
  const [items, setItems]       = useState<Submission[]>([])
  const [loading, setLoading]   = useState(true)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [marking, setMarking]   = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/admin/submissions', { credentials: 'same-origin' })
      .then(r => r.ok ? r.json() : [])
      .then(setItems)
      .finally(() => setLoading(false))
  }, [])

  async function markRead(id: string) {
    setMarking(id)
    const res = await fetch('/api/admin/submissions', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, read: true }),
      credentials: 'same-origin',
    })
    if (res.ok) setItems(prev => prev.map(s => s.id === id ? { ...s, read: true } : s))
    setMarking(null)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-[var(--text)] mb-6">Contact Submissions</h1>

      {loading ? (
        <div className="text-[var(--text-muted)] py-16 text-center">Loading…</div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 border border-[var(--border)] rounded-xl">
          <p className="text-[var(--text-muted)]">No submissions yet.</p>
        </div>
      ) : (
        <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl divide-y divide-[var(--border)]">
          {items.map(s => (
            <div key={s.id}>
              <button
                onClick={() => setExpanded(expanded === s.id ? null : s.id)}
                className="w-full flex items-center gap-4 px-5 py-3 text-left hover:bg-[var(--surface-2)] transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    {!s.read && <span className="inline-block w-2 h-2 rounded-full bg-[var(--accent)] shrink-0" />}
                    <span className="font-medium text-[var(--text)] truncate">{s.name}</span>
                    {s.company && <span className="text-sm text-[var(--text-muted)] truncate">{s.company}</span>}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">{s.email}{s.service ? ` · ${s.service}` : ''}</div>
                </div>
                <div className="shrink-0 flex items-center gap-3">
                  {s.budget && <span className="text-xs text-[var(--text-muted)]">{s.budget}</span>}
                  <span className="text-xs text-[var(--text-muted)]">{new Date(s.createdAt).toLocaleDateString()}</span>
                  <span className="text-[var(--text-muted)]">{expanded === s.id ? '▲' : '▼'}</span>
                </div>
              </button>

              {expanded === s.id && (
                <div className="px-5 pb-4 pt-2 bg-[var(--surface-2)] space-y-3">
                  <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                    {[
                      ['Email', s.email],
                      ['Phone / WhatsApp', s.phone],
                      ['Preferred contact', s.preferredContact],
                      ['Website', s.website],
                      ['Service interest', s.service],
                      ['Budget', s.budget],
                      ['Locale', s.locale],
                      ['Submitted', new Date(s.createdAt).toLocaleString()],
                    ].map(([label, val]) => val ? (
                      <div key={label as string}>
                        <span className="text-[var(--text-muted)]">{label}: </span>
                        <span className="text-[var(--text)]">{val}</span>
                      </div>
                    ) : null)}
                  </div>
                  {s.message && (
                    <div>
                      <div className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide mb-1">Message</div>
                      <p className="text-sm text-[var(--text)] whitespace-pre-wrap">{s.message}</p>
                    </div>
                  )}
                  {!s.read && (
                    <button
                      onClick={() => markRead(s.id)}
                      disabled={marking === s.id}
                      className="mt-1 px-4 py-1.5 rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] text-xs font-medium transition-colors disabled:opacity-50"
                    >
                      {marking === s.id ? 'Marking…' : 'Mark as read'}
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
