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
          <h2 className="font-serif" dangerouslySetInnerHTML={{ __html: t.raw('h2') }} />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="reveal card-lift bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-7"
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] flex items-center justify-center text-[var(--accent)] font-bold font-serif text-lg mb-4">
                {step.num}
              </div>
              <h3 className="font-semibold font-serif text-[var(--text)] mb-2">{step.title}</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
