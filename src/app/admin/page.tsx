'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Stats { caseStudies: number; insights: number; submissions: number }
interface Submission { id: string; name: string; email: string; service?: string; createdAt: string; read?: boolean }

function StatCard({ label, count, href }: { label: string; count: number; href: string }) {
  return (
    <Link href={href} className="block bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-5 hover:border-[var(--accent)] transition-colors">
      <div className="text-3xl font-bold text-[var(--text)]">{count}</div>
      <div className="text-sm text-[var(--text-muted)] mt-1">{label}</div>
    </Link>
  )
}

export default function AdminDashboard() {
  const [stats, setStats]     = useState<Stats>({ caseStudies: 0, insights: 0, submissions: 0 })
  const [recent, setRecent]   = useState<Submission[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/case-studies', { credentials: 'same-origin' }).then(r => r.ok ? r.json() : []),
      fetch('/api/admin/posts', { credentials: 'same-origin' }).then(r => r.ok ? r.json() : []),
      fetch('/api/admin/submissions', { credentials: 'same-origin' }).then(r => r.ok ? r.json() : []),
    ]).then(([cs, posts, subs]) => {
      setStats({
        caseStudies: Array.isArray(cs) ? cs.length : 0,
        insights: Array.isArray(posts) ? posts.length : 0,
        submissions: Array.isArray(subs) ? subs.length : 0,
      })
      setRecent(Array.isArray(subs) ? (subs as Submission[]).slice(0, 5) : [])
    }).finally(() => setLoading(false))
  }, [])

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-[var(--text)]">Dashboard</h1>
        <div className="flex items-center gap-2">
          <Link href="/admin/case-studies/new" className="px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-sm font-medium transition-colors">
            + Case Study
          </Link>
          <Link href="/admin/insights/new" className="px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)] text-sm font-medium transition-colors">
            + Insight
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="text-[var(--text-muted)] py-16 text-center">Loading…</div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-4 mb-8">
            <StatCard label="Case Studies" count={stats.caseStudies} href="/admin/case-studies" />
            <StatCard label="Insights" count={stats.insights} href="/admin/insights" />
            <StatCard label="Submissions" count={stats.submissions} href="/admin/submissions" />
          </div>

          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl">
            <div className="px-5 py-4 border-b border-[var(--border)]">
              <h2 className="text-base font-semibold text-[var(--text)]">Recent Submissions</h2>
            </div>
            {recent.length === 0 ? (
              <p className="px-5 py-6 text-sm text-[var(--text-muted)]">No submissions yet.</p>
            ) : (
              <div className="divide-y divide-[var(--border)]">
                {recent.map(s => (
                  <div key={s.id} className="flex items-center justify-between px-5 py-3">
                    <div>
                      <div className="text-sm font-medium text-[var(--text)]">{s.name}</div>
                      <div className="text-xs text-[var(--text-muted)]">{s.email}{s.service ? ` · ${s.service}` : ''}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {!s.read && <span className="inline-block w-2 h-2 rounded-full bg-[var(--accent)]" />}
                      <span className="text-xs text-[var(--text-muted)]">{new Date(s.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {recent.length > 0 && (
              <div className="px-5 py-3 border-t border-[var(--border)]">
                <Link href="/admin/submissions" className="text-sm text-[var(--accent)] hover:underline">View all submissions →</Link>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
