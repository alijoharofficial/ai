'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'

export default function Services() {
  const t         = useTranslations('services')
  const tabsObj   = t.raw('tabs')   as Record<string, string>
  const panelsObj = t.raw('panels') as Record<string, {
    h3: string; p: string;
    features: Array<{ name: string; desc: string }>;
    statVal: string; statLabel: string
  }>
  const tabs   = Object.values(tabsObj).map(label => ({ label }))
  const panels = Object.values(panelsObj)

  const [active, setActive] = useState(0)
  const panel = panels[active]

  return (
    <section id="services" className="py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="text-center mb-10 reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent)] text-xs font-medium mb-4">
            {t('tag')}
          </div>
          <h2 className="font-serif" dangerouslySetInnerHTML={{ __html: t.raw('h2') as string }} />
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map((tab, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                active === i
                  ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]'
                  : 'bg-[var(--surface-2)] border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 bg-[var(--surface-2)] border border-[var(--border)] rounded-2xl p-6 sm:p-8">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold font-serif text-[var(--text)] mb-3">{panel.h3}</h3>
            <p className="text-[var(--text-muted)] text-sm leading-relaxed mb-6">{panel.p}</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {panel.features.map(f => (
                <div key={f.name} className="flex gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-[var(--accent-soft)] flex items-center justify-center flex-shrink-0">
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden>
                      <path d="M1 4L3.5 6.5L9 1" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[var(--text)]">{f.name}</div>
                    <div className="text-xs text-[var(--text-muted)]">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center lg:border-s border-[var(--border)] lg:ps-6 pt-6 lg:pt-0 border-t lg:border-t-0">
            <div className="text-5xl font-bold font-serif text-[var(--accent)]">{panel.statVal}</div>
            <div className="text-sm font-semibold text-[var(--text)] mt-1">{panel.statLabel}</div>
            <a
              href="#booking"
              className="mt-6 px-5 py-2.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-sm font-semibold transition-colors"
            >
              {t('cta')}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
