'use client'

import { useState, useEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'

const W3F_KEY = 'd3f1e51d-df9e-4937-b5bf-2e99a111f6ec'
const CALENDLY_URL =
  'https://calendly.com/alijohar36/30min?hide_landing_page_details=1&hide_gdpr_banner=1&background_color=09090b&text_color=fafafa&primary_color=2563eb'

interface FormData {
  fn: string; em: string; co: string; ph: string; gl: string; msg: string
}

async function sendW3F(subject: string, fields: Record<string, string>) {
  const form = new FormData()
  form.append('access_key', W3F_KEY)
  form.append('subject', subject)
  for (const [k, v] of Object.entries(fields)) form.append(k, v)
  await fetch('https://api.web3forms.com/submit', { method: 'POST', body: form })
}

export default function Booking() {
  const t       = useTranslations('booking')
  const goals   = t.raw('goals')   as string[]
  const bullets = t.raw('bullets') as string[]

  const [step, setStep]   = useState<1 | 2 | 3>(1)
  const [form, setForm]   = useState<FormData>({ fn: '', em: '', co: '', ph: '', gl: '', msg: '' })
  const [error, setError] = useState('')
  const [busy, setBusy]   = useState(false)
  const dataRef = useRef<FormData>(form)

  function update(field: keyof FormData, val: string) {
    setForm(prev => { const next = { ...prev, [field]: val }; dataRef.current = next; return next })
  }

  async function onNext(e: React.FormEvent) {
    e.preventDefault()
    if (!form.fn || !form.em || !form.co || !form.gl) {
      setError(t('errorRequired'))
      return
    }
    setError('')
    setBusy(true)
    try {
      await sendW3F(`New Lead - Picking Time: ${form.fn} (${form.co})`, {
        Name: form.fn, Email: form.em, Company: form.co,
        Phone: form.ph, Goal: form.gl, 'Business Details': form.msg,
        Status: 'Viewing time slots',
      })
    } catch { /* non-blocking */ }
    setBusy(false)
    setStep(2)
  }

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (typeof e.data === 'string' && e.data.includes('event_scheduled')) {
        const d = dataRef.current
        sendW3F(`BOOKED ✅ - ${d.fn} (${d.co})`, {
          Name: d.fn, Email: d.em, Company: d.co,
          Phone: d.ph, Goal: d.gl, 'Business Details': d.msg,
          Status: 'BOOKED ✅',
        }).catch(() => {})
        setStep(3)
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  const inputCls = 'w-full px-3 py-2.5 rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--text)] text-sm focus:outline-none focus:border-[var(--accent)] transition-colors'

  return (
    <section id="booking" className="py-24 bg-[var(--section-alt)]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div className="reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent)] text-xs font-medium mb-4">
              {t('tag')}
            </div>
            <h2 className="font-serif mb-4" dangerouslySetInnerHTML={{ __html: t.raw('h2') }} />
            <p className="text-[var(--text-muted)] mb-8">{t('subtitle')}</p>

            <ul className="space-y-3 mb-8">
              {bullets.map(b => (
                <li key={b} className="flex items-start gap-3 text-sm text-[var(--text-muted)]">
                  <svg className="mt-0.5 flex-shrink-0" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <circle cx="8" cy="8" r="8" fill="var(--accent)" opacity="0.15"/>
                    <path d="M5 8L7 10L11 6" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: form/calendly */}
          <div className="reveal bg-[var(--surface-2)] border border-[var(--border)] rounded-2xl p-6 sm:p-8" style={{ animationDelay: '0.1s' }}>
            {step === 1 && (
              <form onSubmit={onNext} className="space-y-4">
                <h3 className="font-bold font-serif text-[var(--text)] mb-2">{t('step1Title')}</h3>
                {error && <p className="text-sm text-red-500">{error}</p>}

                <div>
                  <label className="block text-xs font-medium text-[var(--text-muted)] mb-1">{t('fields.name')}</label>
                  <input type="text" value={form.fn} onChange={e => update('fn', e.target.value)} placeholder={t('placeholders.name')} required className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--text-muted)] mb-1">{t('fields.email')}</label>
                  <input type="email" value={form.em} onChange={e => update('em', e.target.value)} placeholder={t('placeholders.email')} required className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--text-muted)] mb-1">{t('fields.company')}</label>
                  <input type="text" value={form.co} onChange={e => update('co', e.target.value)} placeholder={t('placeholders.company')} required className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--text-muted)] mb-1">{t('fields.phone')}</label>
                  <input type="tel" value={form.ph} onChange={e => update('ph', e.target.value)} placeholder={t('placeholders.phone')} className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--text-muted)] mb-1">{t('fields.goal')}</label>
                  <select value={form.gl} onChange={e => update('gl', e.target.value)} required className={inputCls}>
                    <option value="">{t('goalDefault')}</option>
                    {goals.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--text-muted)] mb-1">{t('fields.message')}</label>
                  <textarea
                    value={form.msg} onChange={e => update('msg', e.target.value)}
                    placeholder={t('placeholders.message')} rows={3}
                    className={`${inputCls} resize-none`}
                  />
                </div>
                <button
                  type="submit" disabled={busy}
                  className="w-full py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-semibold transition-colors disabled:opacity-60"
                >
                  {busy ? t('ctaBusy') : t('cta')}
                </button>
              </form>
            )}

            {step === 2 && (
              <div>
                <button onClick={() => setStep(1)} className="text-sm text-[var(--text-muted)] mb-4 flex items-center gap-1 hover:text-[var(--text)]">
                  ← {t('step1Title')}
                </button>
                <p className="font-semibold font-serif text-[var(--text)] mb-4">{t('step2Title')}</p>
                <div className="rounded-xl overflow-hidden" style={{ height: 650 }}>
                  <iframe src={CALENDLY_URL} width="100%" height="100%" frameBorder="0" title="Book a call with Ali Johar" />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-[var(--before-after-plus)]/15 flex items-center justify-center mx-auto mb-4">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
                    <path d="M8 16L13 21L24 10" stroke="var(--before-after-plus)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold font-serif text-[var(--text)] mb-2">{t('step3Title')}</h3>
                <p className="text-sm text-[var(--text-muted)]">{t('step3Body')}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
