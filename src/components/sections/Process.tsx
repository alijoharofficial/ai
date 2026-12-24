import { getTranslations } from 'next-intl/server'

export default async function Process() {
  const t     = await getTranslations('process')
  const steps = t.raw('steps') as Array<{ num: string; title: string; desc: string }>

  return (
    <section id="process" className="py-24 bg-[var(--section-alt)]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="text-center mb-14 reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent)] text-xs font-medium mb-4">
            {t('tag')}
          </div>
          <h2 dangerouslySetInnerHTML={{ __html: t.raw('h2') }} />
        </div>

        {/* Step grid: 1-col mobile → 3-col tablet → 6-col desktop */}
        <div className="relative">
          {/* Horizontal connector line — desktop only */}
          <div
            className="hidden lg:block absolute h-px bg-[var(--border)]"
            style={{ top: '20px', left: 'calc(100% / 12)', right: 'calc(100% / 12)' }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-4">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="reveal flex flex-col items-center text-center lg:items-start lg:text-start"
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                {/* Numbered circle sits on the connector line */}
                <div className="relative z-10 w-10 h-10 rounded-full bg-[var(--surface)] border-2 border-[var(--accent)] flex items-center justify-center text-[var(--accent)] font-bold text-sm mb-5 flex-shrink-0">
                  {step.num}
                </div>
                <h3 className="font-semibold text-[var(--text)] mb-2 leading-snug">{step.title}</h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
