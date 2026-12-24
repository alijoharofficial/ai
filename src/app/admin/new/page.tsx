'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface Post {
  id: string
  title: string
  excerpt?: string
  content?: string
  category?: string
  date?: string
  canonical?: string
  featured?: boolean
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export default function NewPostPage() {
  const router = useRouter()
  const [form, setForm] = useState<Omit<Post, 'id'> & { id: string }>({
    id: '', title: '', excerpt: '', content: '', category: 'article',
    date: new Date().toISOString().split('T')[0], canonical: '', featured: false,
  })
  const [busy, setBusy]   = useState(false)
  const [error, setError] = useState('')

  function update(k: string, v: string | boolean) {
    setForm(prev => ({ ...prev, [k]: v }))
  }

  function autoSlug(title: string) {
    if (!form.id || form.id === slugify(form.title)) {
      update('id', slugify(title))
    }
    update('title', title)
  }

  async function save(e: FormEvent) {
    e.preventDefault()
    if (!form.id || !form.title) { setError('Title and ID are required.'); return }
    setBusy(true)
    setError('')
    try {
      // Load existing posts
      const existing = await fetch('/data/posts.json').then(r => r.json()).catch(() => []) as Post[]
      if (existing.some(p => p.id === form.id)) {
        setError('A post with this ID already exists.')
        setBusy(false)
        return
      }
      const updated: Post[] = [form, ...existing]
      const res = await fetch('/api/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ posts: updated }),
        credentials: 'same-origin',
      })
      if (res.ok) {
        router.push('/admin')
      } else if (res.status === 401) {
        router.push('/login')
      } else {
        const data = await res.json().catch(() => ({}))
        setError((data as { error?: string }).error ?? 'Save failed.')
      }
    } catch {
      setError('Network error.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="min-h-screen bg-[var(--bg)] pt-8 pb-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/admin" className="text-sm text-[var(--muted)] hover:text-[var(--accent)]">← Admin</Link>
          <h1 className="text-xl font-bold text-[var(--text)]">New Post</h1>
        </div>

        <form onSubmit={save} className="space-y-4">
          {error && <p className="text-sm text-red-400 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/20">{error}</p>}

          <div>
            <label className="block text-xs font-medium text-[var(--t2)] mb-1">Title *</label>
            <input type="text" value={form.title} onChange={e => autoSlug(e.target.value)} required
              className="w-full px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--input-bg)] text-[var(--text)] text-sm focus:outline-none focus:border-[var(--accent)]" />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--t2)] mb-1">ID / Slug *</label>
            <input type="text" value={form.id} onChange={e => update('id', slugify(e.target.value))} required
              className="w-full px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--input-bg)] text-[var(--text)] text-sm font-mono focus:outline-none focus:border-[var(--accent)]" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[var(--t2)] mb-1">Category</label>
              <select value={form.category} onChange={e => update('category', e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--input-bg)] text-[var(--text)] text-sm focus:outline-none focus:border-[var(--accent)]">
                <option value="article">Article</option>
                <option value="case">Case Study</option>
                <option value="insight">Insight</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--t2)] mb-1">Date</label>
              <input type="date" value={form.date} onChange={e => update('date', e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--input-bg)] text-[var(--text)] text-sm focus:outline-none focus:border-[var(--accent)]" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--t2)] mb-1">Excerpt</label>
            <textarea value={form.excerpt} onChange={e => update('excerpt', e.target.value)} rows={3}
              className="w-full px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--input-bg)] text-[var(--text)] text-sm focus:outline-none focus:border-[var(--accent)] resize-none" />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--t2)] mb-1">Content (HTML)</label>
            <textarea value={form.content} onChange={e => update('content', e.target.value)} rows={12}
              className="w-full px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--input-bg)] text-[var(--text)] text-sm font-mono focus:outline-none focus:border-[var(--accent)] resize-y" />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--t2)] mb-1">Canonical URL</label>
            <input type="url" value={form.canonical} onChange={e => update('canonical', e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--input-bg)] text-[var(--text)] text-sm focus:outline-none focus:border-[var(--accent)]" />
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.featured} onChange={e => update('featured', e.target.checked)}
              className="w-4 h-4 rounded" />
            <span className="text-sm text-[var(--t2)]">Featured post</span>
          </label>

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={busy}
              className="px-6 py-2.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-h)] text-white font-semibold text-sm transition-colors disabled:opacity-60">
              {busy ? 'Saving…' : 'Publish Post'}
            </button>
            <Link href="/admin"
              className="px-6 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg3)] text-[var(--t2)] font-semibold text-sm hover:text-[var(--text)] transition-colors">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  )
}
