import { getTranslations } from 'next-intl/server'
import achievementsData from '../../../content/achievements.json'

const CASES = ['agency-finder', 'hiring-automation', 'social-automation', 'video-processing'] as const

type CaseData = {
  title: string
  problem: string
  solution: string
  workflow: string[]
  stack: string[]
  metrics: Array<{ value: string; label: string; verified: boolean }>
}

function ArrowRight({ rtl }: { rtl?: boolean }) {
  return (
    <svg
      width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden
      style={rtl ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path d="M2.5 6h7M6.5 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export default async function CaseStudies({ locale }: { locale: string }) {
  const t  = await getTranslations('caseStudies')
  const ta = await getTranslations('achievements')
  const isRtl = locale === 'ar'

  return (
    <section id="case-studies" className="py-24 bg-[var(--section-alt)]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent)] text-xs font-medium mb-4">
            {t('tag')}
          </div>
          <h2 className="font-serif mb-4" dangerouslySetInnerHTML={{ __html: t.raw('h2') as string }} />
          <p className="text-[var(--text-muted)] max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>

        {/* Achievements band */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-16 reveal">
          {achievementsData.map((item) => {
            const statKey = item.label_key.replace('achievements.stat.', '')
            return (
              <div key={item.key} className="relative bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-4 text-center">
                {!item.verified && (
                  <span className="absolute top-2 end-2 text-[9px] font-medium text-[var(--text-muted)] border border-[var(--border)] rounded-full px-1.5 py-0.5">
                    {t('exampleTag')}
                  </span>
                )}
                <div className="text-2xl font-bold font-serif text-[var(--accent)] mb-1">{item.value}</div>
                <div className="text-xs text-[var(--text-muted)] leading-tight">{ta(`stat.${statKey}` as Parameters<typeof ta>[0])}</div>
              </div>
            )
          })}
        </div>

        {/* Case study cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {CASES.map((slug, i) => {
            const c = t.raw(`cases.${slug}`) as CaseData
            const href = locale === 'en'
              ? `/case-studies/${slug}`
              : `/${locale}/case-studies/${slug}`
            return (
              <div
                key={slug}
                className="card-lift reveal bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6 flex flex-col gap-4 hover:border-[var(--accent)] transition-colors"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <h3 className="font-serif text-lg font-bold text-[var(--text)]">{c.title}</h3>

                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                    {t('problemLabel')}
                  </span>
                  <p className="text-sm text-[var(--text-muted)] mt-1 line-clamp-2">{c.problem}</p>
                </div>

                {/* Workflow strip */}
                <div className="flex items-center gap-1 flex-wrap">
                  {c.workflow.map((step, si) => (
                    <div key={si} className="flex items-center gap-1">
                      <span className="text-[10px] bg-[var(--surface-2)] border border-[var(--border)] rounded px-1.5 py-0.5 text-[var(--text)] whitespace-nowrap">
                        {step}
                      </span>
                      {si < c.workflow.length - 1 && (
                        <span className="text-[var(--text-muted)]">
                          <ArrowRight rtl={isRtl} />
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Stack badges */}
                <div className="flex flex-wrap gap-1.5">
                  {c.stack.map(tool => (
                    <span key={tool} className="text-[10px] font-medium bg-[var(--accent-soft)] text-[var(--accent)] rounded-full px-2 py-0.5">
                      {tool}
                    </span>
                  ))}
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[var(--border)]">
                  {c.metrics.map((m, mi) => (
                    <div key={mi} className="relative text-center">
                      {!m.verified && (
                        <span className="absolute -top-1 -end-1 text-[8px] font-medium text-[var(--text-muted)] border border-[var(--border)] rounded-full px-1 leading-tight">
                          {t('exampleTag')}
                        </span>
                      )}
                      <div className="text-sm font-bold font-serif text-[var(--accent)]">{m.value}</div>
                      <div className="text-[10px] text-[var(--text-muted)] leading-tight">{m.label}</div>
                    </div>
                  ))}
                </div>

                <a
                  href={href}
                  className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline"
                >
                  {t('ctaCard')} →
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
