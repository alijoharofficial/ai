import { getTranslations } from 'next-intl/server'

export default async function Footer({ locale }: { locale: string }) {
  const t       = await getTranslations('footer')
  const links   = t.raw('links') as Array<{ label: string; href: string }>
  const svcs    = t.raw('services') as string[]

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] mt-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center text-[var(--accent-contrast)] font-bold text-sm">
                AJ
              </span>
              <span className="font-bold font-serif text-[var(--text)]">Ali Johar</span>
            </div>
            <p className="text-sm text-[var(--text-muted)] max-w-sm leading-relaxed mb-4">
              {t('tagline')}
            </p>
            <div className="flex flex-col gap-1">
              <a
                href="mailto:info@alijohar.work"
                className="text-sm text-[var(--accent)] hover:underline"
              >
                <span className="text-[var(--text-muted)] me-1">{t('emailInfo')}:</span>
                info@alijohar.work
              </a>
              <a
                href="mailto:ali@alijohar.work"
                className="text-sm text-[var(--text-muted)] hover:text-[var(--accent)] hover:underline transition-colors"
              >
                <span className="me-1">{t('emailDirect')}:</span>
                ali@alijohar.work
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-4">
              {t('servicesTitle')}
            </h3>
            <ul className="space-y-2.5">
              {svcs.map(svc => (
                <li key={svc}>
                  <a href="#services" className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
                    {svc}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-4">
              {t('linksTitle')}
            </h3>
            <ul className="space-y-2.5">
              {links.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href.startsWith('/') && link.href !== '/' && locale !== 'en'
                      ? `/${locale}${link.href}`
                      : link.href}
                    className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://www.linkedin.com/in/ali-johar-the-ai-expert/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[var(--text-muted)]">{t('copy')} {t('rights')}</p>
          <p className="text-xs text-[var(--text-muted)]">
            alijohar.work
          </p>
        </div>
      </div>
    </footer>
  )
}
