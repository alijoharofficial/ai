'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [pw, setPw]       = useState('')
  const [err, setErr]     = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setErr('')
    setLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ password: pw }),
      })
      if (res.ok) {
        router.push('/admin')
      } else if (res.status === 429) {
        setErr('Too many attempts. Please wait and try again.')
      } else {
        setErr('Incorrect password.')
      }
    } catch {
      setErr('Network error. Please try again.')
    } finally {
      setLoading(false)
      setPw('')
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[var(--bg)] px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex w-12 h-12 rounded-xl bg-[var(--accent)] items-center justify-center text-white font-bold text-lg mb-4">
            AJ
          </div>
          <h1 className="text-2xl font-bold text-[var(--text)]">Admin Login</h1>
        </div>

        <form
          onSubmit={submit}
          className="bg-[var(--bg3)] border border-[var(--border)] rounded-2xl p-6 space-y-4"
        >
          <div>
            <label htmlFor="pw" className="block text-sm font-medium text-[var(--text)] mb-1.5">
              Password
            </label>
            <input
              id="pw"
              type="password"
              value={pw}
              onChange={e => setPw(e.target.value)}
              required
              autoFocus
              className="w-full px-4 py-3 rounded-xl bg-[var(--input-bg)] border border-[var(--border)] text-[var(--text)] text-sm focus:outline-none focus:border-[var(--accent)] transition-colors"
            />
          </div>

          {err && (
            <p className="text-sm text-red-400">{err}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-h)] text-white font-semibold transition-colors disabled:opacity-60"
          >
            {loading ? 'Verifying…' : 'Sign In'}
          </button>
        </form>
      </div>
    </main>
  )
}
