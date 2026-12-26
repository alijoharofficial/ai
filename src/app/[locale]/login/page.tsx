'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'

function LoginForm() {
  const t      = useTranslations('login')
  const router = useRouter()
  const params = useSearchParams()
  const [pw, setPw]           = useState('')
  const [err, setErr]         = useState('')
  const [loading, setLoading] = useState(false)

  // Only honour internal /admin paths
  const rawFrom = params.get('from') ?? ''
  const from    = rawFrom.startsWith('/admin') ? rawFrom : '/admin'

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setErr('')
    setLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method:      'POST',
        headers:     { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body:        JSON.stringify({ password: pw }),
      })
      if (res.ok) {
        router.push(from)
      } else if (res.status === 429) {
        setErr(t('errorTooMany'))
      } else if (res.status === 401) {
        setErr(t('errorWrong'))
      } else if (res.status === 500) {
        setErr(t('errorServer'))
      } else {
        setErr(t('errorUnknown'))
      }
    } catch {
      setErr(t('errorNetwork'))
    } finally {
      setLoading(false)
      setPw('')
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[var(--bg)] px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex w-12 h-12 rounded-xl bg-[var(--accent)] items-center justify-center text-[var(--accent-contrast)] font-bold text-lg mb-4">
            AJ
          </div>
          <h1 className="text-2xl font-bold text-[var(--text)]">{t('title')}</h1>
        </div>

        <form
          onSubmit={submit}
          className="bg-[var(--surface-2)] border border-[var(--border)] rounded-2xl p-6 space-y-4"
        >
          <div>
            <label htmlFor="pw" className="block text-sm font-medium text-[var(--text)] mb-1.5">
              {t('passwordLabel')}
            </label>
            <input
              id="pw"
              type="password"
              value={pw}
              onChange={e => setPw(e.target.value)}
              required
              autoFocus
              placeholder={t('passwordPlaceholder')}
              className="w-full px-4 py-3 rounded-xl bg-[var(--input-bg)] border border-[var(--border)] text-[var(--text)] text-sm focus:outline-none focus:border-[var(--accent)] transition-colors"
            />
          </div>

          {err && (
            <p className="text-sm text-red-400">{err}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-semibold transition-colors disabled:opacity-60"
          >
            {loading ? t('submitting') : t('submit')}
          </button>
        </form>
      </div>
    </main>
  )
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}
