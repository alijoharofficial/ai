import { getTranslations } from 'next-intl/server'

const RESULTS = [
  { val: '20×', label: 'ROAS', sub: 'Curl by M · Sweden' },
  { val: '$1.23', label: 'Cost per Lead', sub: 'Build-A-Bear · Sweden' },
  { val: '500+', label: 'Leads / 30 days', sub: 'The Joint · USA' },
  { val: '90%', label: 'Automated', sub: 'GHL pipeline builds' },
]

export default async function Results() {
  const t = await getTranslations('results')

  return (
    <section id="results" className="py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="text-center mb-14 reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent)] text-xs font-medium mb-4">
            {t('tag')}
          </div>
          <h2 className="font-serif" dangerouslySetInnerHTML={{ __html: t.raw('h2') }} />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 reveal">
          {RESULTS.map((s, i) => (
            <div
              key={s.label}
              className="card-lift bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-7 text-center"
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <div className="text-4xl font-bold font-serif text-[var(--accent)] mb-1">{s.val}</div>
              <div className="font-semibold text-[var(--text)] mb-1">{s.label}</div>
              <div className="text-xs text-[var(--text-muted)]">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
