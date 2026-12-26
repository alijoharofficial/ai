'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import DynamicList from './DynamicList'

interface FormData {
  id: string
  slug: string
  title: string
  type: string
  date: string
  summary: string
  content: string
  target_keyword: string
  category: string
  tags: string[]
  featured: boolean
  status: string
  meta_title: string
  meta_description: string
}

const DEFAULTS: FormData = {
  id: '', slug: '', title: '', type: 'article',
  date: new Date().toISOString().slice(0, 10),
  summary: '', content: '', target_keyword: '', category: '',
  tags: [], featured: false, status: 'draft',
  meta_title: '', meta_description: '',
}

interface Props {
  initial?: Partial<FormData>
  submitUrl: string
  method: 'POST' | 'PUT'
  heading: string
}

export default function InsightForm({ initial, submitUrl, method, heading }: Props) {
  const router = useRouter()
  const [form, setForm] = useState<FormData>({ ...DEFAULTS, ...initial })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  function set<K extends keyof FormData>(k: K, v: FormData[K]) {
    setForm(prev => ({ ...prev, [k]: v }))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const payload = { ...form, id: form.id || form.slug || undefined }
      const res = await fetch(submitUrl, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        credentials: 'same-origin',
      })
      if (res.ok) {
        router.push('/admin/insights')
      } else if (res.status === 401) {
        window.location.replace('/login')
      } else {
        const d = await res.json().catch(() => ({}))
        setError(d.error ?? 'Save failed')
      }
    } catch {
      setError('Network error')
    } finally {
      setSaving(false)
    }
  }

  const inp = 'w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-lg px-3 py-2 text-sm text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]'
  const lbl = 'block text-sm font-medium text-[var(--text)] mb-1'

  return (
    <form onSubmit={submit} className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold text-[var(--text)]">{heading}</h1>
        <button type="button" onClick={() => router.back()} className="text-sm text-[var(--text-muted)] hover:text-[var(--text)]">← Back</button>
      </div>

      {error && <div className="rounded-lg bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-500">{error}</div>}

      <div>
        <label className={lbl}>Title *</label>
        <input value={form.title} onChange={e => set('title', e.target.value)} required className={inp} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={lbl}>Slug / ID</label>
          <input value={form.slug} onChange={e => set('slug', e.target.value)} className={inp} placeholder="auto-generated if blank" />
        </div>
        <div>
          <label className={lbl}>Date</label>
          <input type="date" value={form.date} onChange={e => set('date', e.target.value)} className={inp} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={lbl}>Type</label>
          <select value={form.type} onChange={e => set('type', e.target.value)} className={inp}>
            <option value="article">Article</option>
            <option value="case-note">Case Note</option>
            <option value="insight">Insight</option>
          </select>
        </div>
        <div>
          <label className={lbl}>Status</label>
          <select value={form.status} onChange={e => set('status', e.target.value)} className={inp}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
      </div>

      <div>
        <label className={lbl}>Summary</label>
        <textarea value={form.summary} onChange={e => set('summary', e.target.value)} rows={2} className={inp} />
      </div>

      <div>
        <label className={lbl}>Content (markdown)</label>
        <textarea value={form.content} onChange={e => set('content', e.target.value)} rows={12} className={`${inp} font-mono text-xs`} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={lbl}>Target Keyword</label>
          <input value={form.target_keyword} onChange={e => set('target_keyword', e.target.value)} className={inp} />
        </div>
        <div>
          <label className={lbl}>Category</label>
          <input value={form.category} onChange={e => set('category', e.target.value)} className={inp} />
        </div>
      </div>

      <DynamicList label="Tags" values={form.tags} onChange={v => set('tags', v)} placeholder="tag" />

      <div>
        <label className={lbl}>Meta Title</label>
        <input value={form.meta_title} onChange={e => set('meta_title', e.target.value)} className={inp} />
      </div>
      <div>
        <label className={lbl}>Meta Description</label>
        <textarea value={form.meta_description} onChange={e => set('meta_description', e.target.value)} rows={2} className={inp} />
      </div>

      <div className="flex items-center gap-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={form.featured} onChange={e => set('featured', e.target.checked)} className="w-4 h-4 accent-[var(--accent)]" />
          <span className="text-sm text-[var(--text)]">Featured</span>
        </label>
      </div>

      <div className="pt-2 flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-sm font-medium transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving…' : 'Save Insight'}
        </button>
        <button type="button" onClick={() => router.back()} className="px-6 py-2.5 rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] text-sm font-medium transition-colors">
          Cancel
        </button>
      </div>
    </form>
  )
}
