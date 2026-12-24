import Image from 'next/image'
import { getTranslations } from 'next-intl/server'

export default async function Hero() {
  const t = await getTranslations('hero')

  const statsObj = t.raw('stats') as Record<string, { val: string; label: string; sub: string }>
  const stats = Object.values(statsObj)

  return (
    <section className="relative min-h-screen flex items-center pt-16 pb-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[var(--bg)] pointer-events-none" />
      <div className="absolute top-0 end-0 w-1/2 h-full bg-gradient-to-l from-[var(--accent)]/5 to-transparent pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <div className="reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] text-xs font-medium mb-6">
              {t('eyebrow')}
            </div>

            <h1 className="font-serif mb-6"
              dangerouslySetInnerHTML={{ __html: t.raw('h1') }}
            />

            <p className="text-lg text-[var(--text-muted)] leading-relaxed mb-8 max-w-xl">
              {t('body')}
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              <a
                href="#booking"
                className="px-6 py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-semibold shadow-[var(--shadow)] transition-colors"
              >
                {t('cta1')}
              </a>
              <a
                href="#results"
                className="px-6 py-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] hover:bg-[var(--border)] text-[var(--text)] font-semibold transition-colors"
              >
                {t('cta2')}
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map(s => (
                <div key={s.label} className="text-center sm:text-start">
                  <div className="text-2xl font-bold font-serif text-[var(--text)]">{s.val}</div>
                  <div className="text-xs font-semibold text-[var(--accent)] uppercase tracking-wide">{s.label}</div>
                  <div className="text-xs text-[var(--text-muted)]">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: photo */}
          <div className="relative hidden lg:block reveal" style={{ animationDelay: '0.15s' }}>
            <div className="relative w-full aspect-[4/5] max-w-md mx-auto">
              <div className="absolute inset-0 rounded-2xl overflow-hidden border border-[var(--accent)]/20 bg-[var(--surface-2)] shadow-[var(--shadow)]">
                <Image
                  src="/images/ali-johar-photo-1.jpg"
                  alt={t('photoAlt')}
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="absolute bottom-6 start-6 end-6 p-4 rounded-xl bg-[var(--overlay-bg)] backdrop-blur-sm border border-[var(--border)]">
                <div className="font-bold font-serif text-[var(--text)]">Ali Johar</div>
                <div className="text-sm text-[var(--text-muted)]">AI Growth Partner</div>
                <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--before-after-plus)]/15 text-[var(--before-after-plus)] text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--before-after-plus)] animate-pulse" />
                  {t('available')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
