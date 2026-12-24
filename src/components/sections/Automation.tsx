import { getTranslations } from 'next-intl/server'

const TOOLS = [
  { name: 'Zapier', desc: 'Connect 5,000+ apps in automated workflows' },
  { name: 'AppSheet', desc: 'No-code mobile apps for field operations' },
  { name: 'Go High Level', desc: 'All-in-one CRM and marketing automation' },
  { name: 'Make (Integromat)', desc: 'Visual automation for complex workflows' },
  { name: 'Klaviyo', desc: 'AI-personalized email marketing' },
  { name: 'AI Document AI', desc: 'Extract & classify data from documents' },
]

export default async function Automation() {
  const t = await getTranslations('automation')

  return (
    <section id="automation" className="py-24 bg-[var(--section-alt)]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="lg:flex lg:gap-16 items-start">
          <div className="lg:w-2/5 mb-12 lg:mb-0 reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent)] text-xs font-medium mb-4">
              {t('tag')}
            </div>
            <h2 className="font-serif mb-4" dangerouslySetInnerHTML={{ __html: t.raw('h2') }} />
            <p className="text-[var(--text-muted)] leading-relaxed mb-6">{t('subtitle')}</p>
            <a
              href="#booking"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-semibold text-sm transition-colors"
            >
              Book Consultation
            </a>
          </div>

          <div className="lg:w-3/5 grid sm:grid-cols-2 gap-4 reveal" style={{ animationDelay: '0.1s' }}>
            {TOOLS.map((tool, i) => (
              <div
                key={tool.name}
                className="card-lift bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-5"
                style={{ animationDelay: `${0.1 + i * 0.06}s` }}
              >
                <div className="font-semibold font-serif text-[var(--text)] mb-1">{tool.name}</div>
                <div className="text-sm text-[var(--text-muted)]">{tool.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
