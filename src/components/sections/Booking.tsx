'use client'

import { useState, useEffect, useRef } from 'react'

const W3F_KEY = 'd3f1e51d-df9e-4937-b5bf-2e99a111f6ec'
const CALENDLY_URL =
  'https://calendly.com/alijohar36/30min?hide_landing_page_details=1&hide_gdpr_banner=1&background_color=09090b&text_color=fafafa&primary_color=2563eb'

const GOALS = [
  'Select your primary goal',
  'Generate more qualified leads with AI',
  'Reduce cost per lead / acquisition',
  'Scale paid ads profitably (Google / Meta / TikTok)',
  'Set up analytics and attribution properly',
  'Improve conversion rates and funnel performance',
  'Build GHL CRM and automation system',
  'Automate internal workflows and reporting',
  'Build a custom AppSheet app for my team',
  'Automate lead follow-up and nurturing',
  'AI Marketing + AI Automation combined strategy',
  '90-day AI roadmap for my business',
]

const BULLETS = [
  'Review your current marketing and identify the biggest leaks',
  'Map your internal processes ready for AI automation',
  'Show exactly what\'s possible within your budget and timeline',
  'Give you a prioritized list of quick wins to start immediately',
  'No obligation. You walk away with real value either way',
]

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
    if (!form.fn || !form.em || !form.co || !form.gl || form.gl === GOALS[0]) {
      setError('Please fill all required fields.')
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

  return (
    <section id="booking" className="py-24 bg-[var(--bg2)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--bg3)] text-[var(--muted)] text-xs font-medium uppercase tracking-wider mb-4">
              Free Consultation
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text)] mb-4">
              Book Your Free Strategy Call
            </h2>
            <p className="text-[var(--t2)] mb-8">
              30 minutes. Zero pitch. I&apos;ll review your setup, identify your best AI opportunities, and give you a clear action plan at no cost to you.
            </p>

            <div className="text-sm font-semibold text-[var(--text)] mb-4">What We&apos;ll Cover</div>
            <ul className="space-y-3 mb-6">
              {BULLETS.map(b => (
                <li key={b} className="flex items-start gap-3 text-sm text-[var(--t2)]">
                  <svg className="mt-0.5 flex-shrink-0" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="8" fill="var(--accent)" opacity="0.15" />
                    <path d="M5 8L7 10L11 6" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {b}
                </li>
              ))}
            </ul>
            <p className="text-xs text-[var(--muted)]">Prefer to reach out directly? All contact details are available in the footer below.</p>
          </div>

          {/* Right: form/calendly */}
          <div className="bg-[var(--bg3)] border border-[var(--border)] rounded-2xl p-6 sm:p-8">
            {step === 1 && (
              <form onSubmit={onNext} className="space-y-4">
                <h3 className="font-bold text-[var(--text)] mb-2">Request Your Free Call</h3>
                {error && <p className="text-sm text-red-500">{error}</p>}
                <div>
                  <label className="block text-xs font-medium text-[var(--t2)] mb-1">Full Name <span className="text-red-500">*</span></label>
                  <input
                    type="text" value={form.fn} onChange={e => update('fn', e.target.value)}
                    placeholder="Your full name" required
                    className="w-full px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--input-bg)] text-[var(--text)] text-sm focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--t2)] mb-1">Business Email <span className="text-red-500">*</span></label>
                  <input
                    type="email" value={form.em} onChange={e => update('em', e.target.value)}
                    placeholder="you@company.com" required
                    className="w-full px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--input-bg)] text-[var(--text)] text-sm focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--t2)] mb-1">Company Name <span className="text-red-500">*</span></label>
                  <input
                    type="text" value={form.co} onChange={e => update('co', e.target.value)}
                    placeholder="Your company" required
                    className="w-full px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--input-bg)] text-[var(--text)] text-sm focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--t2)] mb-1">Phone / WhatsApp</label>
                  <input
                    type="tel" value={form.ph} onChange={e => update('ph', e.target.value)}
                    placeholder="+60 12 345 6789"
                    className="w-full px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--input-bg)] text-[var(--text)] text-sm focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--t2)] mb-1">I Need Help With <span className="text-red-500">*</span></label>
                  <select
                    value={form.gl} onChange={e => update('gl', e.target.value)} required
                    className="w-full px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--input-bg)] text-[var(--text)] text-sm focus:outline-none focus:border-[var(--accent)]"
                  >
                    {GOALS.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--t2)] mb-1">Tell me about your business (optional)</label>
                  <textarea
                    value={form.msg} onChange={e => update('msg', e.target.value)}
                    placeholder="Brief description of your business, current challenges, and what you hope to achieve..."
                    rows={3}
                    className="w-full px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--input-bg)] text-[var(--text)] text-sm focus:outline-none focus:border-[var(--accent)] resize-none"
                  />
                </div>
                <button
                  type="submit" disabled={busy}
                  className="w-full py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-h)] text-white font-semibold transition-colors disabled:opacity-60"
                >
                  {busy ? 'Sending…' : 'Next →'}
                </button>
              </form>
            )}

            {step === 2 && (
              <div>
                <button onClick={() => setStep(1)} className="text-sm text-[var(--muted)] mb-4 flex items-center gap-1 hover:text-[var(--text)]">
                  ← Back
                </button>
                <p className="font-semibold text-[var(--text)] mb-4">Pick a date &amp; time for your free call</p>
                <div className="rounded-xl overflow-hidden" style={{ height: 650 }}>
                  <iframe
                    src={CALENDLY_URL}
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    title="Book a call with Ali Johar"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-[var(--green)]/15 flex items-center justify-center mx-auto mb-4">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M8 16L13 21L24 10" stroke="var(--green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[var(--text)] mb-2">Call Booked &amp; Confirmed!</h3>
                <p className="text-sm text-[var(--t2)]">A confirmation email has been sent to your inbox. The meeting has been added to both calendars automatically. You&apos;ll receive a reminder from Calendly before the call.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
