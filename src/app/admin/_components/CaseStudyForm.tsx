'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import DynamicList from './DynamicList'
import DynamicMetrics from './DynamicMetrics'

interface Metric { value: string; label: string }
interface StorySection { heading: string; body: string }
interface FormData {
  slug: string
  title: string
  industry: string
  service: string
  challenge: string
  approach: string[]
  results: string[]
  metrics: Metric[]
  stack: string[]
  order: number
  published: boolean
  featured: boolean
  coverImage: string
  relatedCaseStudy: string
  relatedPost: string
  story: StorySection[]
}

const DEFAULTS: FormData = {
  slug: '', title: '', industry: '', service: '', challenge: '',
  approach: [], results: [], metrics: [], stack: [],
  order: 99, published: false, featured: false,
  coverImage: '', relatedCaseStudy: '', relatedPost: '', story: [],
}

interface Props {
  initial?: Partial<FormData>
  submitUrl: string
  method: 'POST' | 'PUT'
  heading: string
}

export default function CaseStudyForm({ initial, submitUrl, method, heading }: Props) {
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
      const res = await fetch(submitUrl, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          coverImage: form.coverImage || undefined,
          relatedCaseStudy: form.relatedCaseStudy || undefined,
          relatedPost: form.relatedPost || undefined,
        }),
        credentials: 'same-origin',
      })
      if (res.ok) {
        router.push('/admin/case-studies')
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

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={lbl}>Slug *</label>
          <input value={form.slug} onChange={e => set('slug', e.target.value)} required className={inp} placeholder="beauty-clinic" />
        </div>
        <div>
          <label className={lbl}>Order</label>
          <input type="number" value={form.order} onChange={e => set('order', Number(e.target.value))} className={inp} />
        </div>
      </div>

      <div>
        <label className={lbl}>Title *</label>
        <input value={form.title} onChange={e => set('title', e.target.value)} required className={inp} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={lbl}>Industry</label>
          <input value={form.industry} onChange={e => set('industry', e.target.value)} className={inp} />
        </div>
        <div>
          <label className={lbl}>Service</label>
          <input value={form.service} onChange={e => set('service', e.target.value)} className={inp} placeholder="paid-media" />
        </div>
      </div>

      <div>
        <label className={lbl}>Challenge</label>
        <textarea value={form.challenge} onChange={e => set('challenge', e.target.value)} rows={3} className={inp} />
      </div>

      <DynamicList label="Approach" values={form.approach} onChange={v => set('approach', v)} placeholder="Step description" />
      <DynamicList label="Results" values={form.results} onChange={v => set('results', v)} placeholder="Result description" />
      <DynamicMetrics values={form.metrics} onChange={v => set('metrics', v)} />
      <DynamicList label="Stack" values={form.stack} onChange={v => set('stack', v)} placeholder="e.g. Meta Ads" />

      <div>
        <label className={lbl}>Cover Image URL</label>
        <input value={form.coverImage} onChange={e => set('coverImage', e.target.value)} className={inp} placeholder="https://…" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={lbl}>Related Case Study slug</label>
          <input value={form.relatedCaseStudy} onChange={e => set('relatedCaseStudy', e.target.value)} className={inp} />
        </div>
        <div>
          <label className={lbl}>Related Post ID</label>
          <input value={form.relatedPost} onChange={e => set('relatedPost', e.target.value)} className={inp} />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={form.published} onChange={e => set('published', e.target.checked)} className="w-4 h-4 accent-[var(--accent)]" />
          <span className="text-sm text-[var(--text)]">Published</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={form.featured} onChange={e => set('featured', e.target.checked)} className="w-4 h-4 accent-[var(--accent)]" />
          <span className="text-sm text-[var(--text)]">Featured on home</span>
        </label>
      </div>

      <div className="pt-2 flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-sm font-medium transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving…' : 'Save Case Study'}
        </button>
        <button type="button" onClick={() => router.back()} className="px-6 py-2.5 rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] text-sm font-medium transition-colors">
          Cancel
        </button>
      </div>
    </form>
  )
}
