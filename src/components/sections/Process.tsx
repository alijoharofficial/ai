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

        {/* Desktop: 6-col horizontal timeline */}
        <div className="hidden lg:block relative">
          {/* Accent line from centre of circle 1 to centre of circle 6 */}
          <div
            aria-hidden
            className="absolute h-0.5 bg-[var(--accent)]"
            style={{
              top: '20px',
              left:  'calc(100% / 12)',
              right: 'calc(100% / 12)',
            }}
          />

          <div className="grid grid-cols-6 gap-4">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="reveal flex flex-col items-center text-center"
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                <div className="relative z-10 w-10 h-10 rounded-full bg-[var(--surface)] border-2 border-[var(--accent)] flex items-center justify-center text-[var(--accent)] font-bold text-sm mb-5 flex-shrink-0">
                  {step.num}
                </div>
                <h3 className="font-semibold text-[var(--text)] mb-2 leading-snug">{step.title}</h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile + tablet: vertical timeline */}
        <div className="lg:hidden relative ps-10">
          <div className="space-y-8">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="reveal relative flex gap-5"
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                {/* Circle */}
                <div className="absolute -start-10 top-0 z-10 w-9 h-9 rounded-full bg-[var(--surface)] border-2 border-[var(--accent)] flex items-center justify-center text-[var(--accent)] font-bold text-sm flex-shrink-0">
                  {step.num}
                </div>
                {/* Connector line: from bottom of this circle to centre of next circle.
                    Only rendered for every step except the last, so the line never
                    extends past circle 06 regardless of how many steps there are. */}
                {i < steps.length - 1 && (
                  <div
                    aria-hidden
                    className="absolute w-0.5 bg-[var(--accent)]"
                    style={{
                      insetInlineStart: '-23px',
                      top: '36px',
                      bottom: '-50px',
                    }}
                  />
                )}
                {/* Content — ps-3 adds 12 px to the existing 4 px gap between circle and text */}
                <div className="ps-3">
                  <h3 className="font-semibold text-[var(--text)] mb-1 leading-snug">{step.title}</h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
