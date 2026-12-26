import Image from 'next/image'
import { getTranslations } from 'next-intl/server'

export default async function About() {
  const t       = await getTranslations('about')
  const markets = t.raw('markets') as Array<{ flag: string; label: string }>
  const certs   = t.raw('certs')   as Array<{ label: string }>

  return (
    <section id="about" className="py-24 bg-[var(--section-about)]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="lg:flex lg:gap-16 items-center">
          {/* Photo */}
          <div className="lg:w-2/5 mb-12 lg:mb-0 reveal">
            <div className="relative aspect-[4/5] max-w-sm mx-auto rounded-2xl overflow-hidden border border-[var(--border)] shadow-[var(--shadow)]">
              <Image
                src="/images/ali-johar-photo-2.jpg"
                alt={t('photo2Alt')}
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Copy */}
          <div className="lg:w-3/5 reveal" style={{ animationDelay: '0.1s' }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent)] text-xs font-medium mb-4">
              {t('tag')}
            </div>
            <h2 className="font-serif mb-4" dangerouslySetInnerHTML={{ __html: t.raw('h2') as string }} />
            <p className="text-[var(--text-muted)] leading-relaxed mb-6">{t('body1')}</p>
            <p className="text-[var(--text-muted)] leading-relaxed mb-8">{t('body2')}</p>

            {/* Markets */}
            <div className="mb-6">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3">{t('marketsTitle')}</h3>
              <div className="flex flex-wrap gap-2">
                {markets.map(m => (
                  <span key={m.label} className="px-3 py-1 rounded-full bg-[var(--surface-2)] border border-[var(--border)] text-xs font-medium text-[var(--text)]">
                    {m.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Certs */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3">{t('certsTitle')}</h3>
              <div className="flex flex-wrap gap-2">
                {certs.map(c => (
                  <span key={c.label} className="px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-medium">
                    {c.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
