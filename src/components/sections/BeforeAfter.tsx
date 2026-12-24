import { getTranslations } from 'next-intl/server'

export default async function BeforeAfter() {
  const t    = await getTranslations('beforeAfter')
  const rows = t.raw('rows') as Array<{ metric: string; before: string; after: string }>

  return (
    <section id="before-after" className="py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="text-center mb-14 reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent)] text-xs font-medium mb-4">
            {t('tag')}
          </div>
          <h2 className="font-serif" dangerouslySetInnerHTML={{ __html: t.raw('h2') as string }} />
        </div>

        <div className="reveal overflow-hidden rounded-2xl border border-[var(--border)]">
          {/* Header */}
          <div className="grid grid-cols-[1fr_1fr_1fr] bg-[var(--surface-2)] px-6 py-3 border-b border-[var(--border)]">
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">{t('colMetric')}</span>
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--before-after-minus)]">{t('colBefore')}</span>
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--before-after-plus)]">{t('colAfter')}</span>
          </div>

          {rows.map((row, i) => (
            <div
              key={row.metric}
              className={`grid grid-cols-[1fr_1fr_1fr] px-6 py-4 ${i % 2 === 0 ? 'bg-[var(--bg)]' : 'bg-[var(--surface)]'} border-b border-[var(--border)] last:border-0`}
            >
              <span className="text-sm font-medium text-[var(--text)] pe-4">{row.metric}</span>
              <span className="text-sm text-[var(--before-after-minus)] pe-4">{row.before}</span>
              <span className="text-sm text-[var(--before-after-plus)] font-medium">{row.after}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
