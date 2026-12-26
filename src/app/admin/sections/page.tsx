'use client'

import { useState, useEffect } from 'react'

interface SiteSection { key: string; label: string; data: Record<string, unknown>; updatedAt?: string }

export default function SectionsPage() {
  const [sections, setSections] = useState<SiteSection[]>([])
  const [loading, setLoading]   = useState(true)
  const [editing, setEditing]   = useState<Record<string, string>>({})
  const [saving, setSaving]     = useState<string | null>(null)
  const [errors, setErrors]     = useState<Record<string, string>>({})
  const [success, setSuccess]   = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/admin/sections', { credentials: 'same-origin' })
      .then(r => r.ok ? r.json() : [])
      .then((data: SiteSection[]) => {
        setSections(data)
        const init: Record<string, string> = {}
        data.forEach(s => { init[s.key] = JSON.stringify(s.data, null, 2) })
        setEditing(init)
      })
      .finally(() => setLoading(false))
  }, [])

  async function save(key: string, label: string) {
    setSaving(key)
    setErrors(prev => ({ ...prev, [key]: '' }))
    let data: Record<string, unknown>
    try {
      data = JSON.parse(editing[key] ?? '{}')
    } catch {
      setErrors(prev => ({ ...prev, [key]: 'Invalid JSON' }))
      setSaving(null)
      return
    }
    const res = await fetch('/api/admin/sections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, label, data }),
      credentials: 'same-origin',
    })
    if (res.ok) {
      setSuccess(key)
      setTimeout(() => setSuccess(null), 2000)
    } else {
      setErrors(prev => ({ ...prev, [key]: 'Save failed' }))
    }
    setSaving(null)
  }

  const inp = 'w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-lg px-3 py-2 text-sm text-[var(--text)] font-mono focus:outline-none focus:ring-2 focus:ring-[var(--ring)]'

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-[var(--text)] mb-6">Site Sections</h1>

      {loading ? (
        <div className="text-[var(--text-muted)] py-16 text-center">Loading…</div>
      ) : sections.length === 0 ? (
        <div className="text-center py-16 border border-[var(--border)] rounded-xl">
          <p className="text-[var(--text-muted)]">No sections stored in KV yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {sections.map(s => (
            <div key={s.key} className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="font-semibold text-[var(--text)]">{s.label}</div>
                  <div className="text-xs text-[var(--text-muted)]">{s.key}{s.updatedAt ? ` · ${new Date(s.updatedAt).toLocaleString()}` : ''}</div>
                </div>
                {success === s.key && <span className="text-xs text-green-500 font-medium">Saved ✓</span>}
              </div>
              {errors[s.key] && <div className="mb-2 text-xs text-red-500">{errors[s.key]}</div>}
              <textarea
                value={editing[s.key] ?? ''}
                onChange={e => setEditing(prev => ({ ...prev, [s.key]: e.target.value }))}
                rows={10}
                className={inp}
              />
              <button
                onClick={() => save(s.key, s.label)}
                disabled={saving === s.key}
                className="mt-3 px-5 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-sm font-medium transition-colors disabled:opacity-50"
              >
                {saving === s.key ? 'Saving…' : 'Save'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
