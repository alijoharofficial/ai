import { getTranslations } from 'next-intl/server'
import { readFileSync } from 'fs'
import { join } from 'path'
import AdminLink from '@/components/ui/AdminLink'
import { FOOTER_CASE_STUDIES, FOOTER_BLOG_POSTS } from '@/lib/footer-config'

function readCaseStudy(slug: string): { title: string } | null {
  try {
    const raw = readFileSync(join(process.cwd(), 'content/case-studies', `${slug}.json`), 'utf-8')
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function readPosts(): Array<{ slug: string; title: string; status: string }> {
  try {
    const raw = readFileSync(join(process.cwd(), 'data/posts.json'), 'utf-8')
    return JSON.parse(raw)
  } catch {
    return []
  }
}

export default async function Footer({ locale }: { locale: string }) {
  const t     = await getTranslations('footer')
  const links = t.raw('links') as Array<{ label: string; href: string }>
  const svcs  = t.raw('services') as string[]

  const homeHref = locale === 'en' ? '' : `/${locale}`

  // Build popular case studies links (skip missing files)
  const caseLinks = FOOTER_CASE_STUDIES
    .map(slug => { const cs = readCaseStudy(slug); return cs ? { label: cs.title, href: `${homeHref}/case-studies/${slug}` } : null })
    .filter((x): x is { label: string; href: string } => x !== null)

  // Build popular blog post links (published only)
  const posts = readPosts()
  const blogLinks = FOOTER_BLOG_POSTS
    .map(slug => posts.find(p => p.slug === slug && p.status === 'published'))
    .filter((p): p is NonNullable<typeof p> => !!p)
    .map(p => ({
      label: p.title,
      href:  `${homeHref}/insights/${p.slug}`,
    }))

  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--footer-bg)]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16">
        {/* Desktop: 5-col grid (brand×2, Services, Quick Links, Cases). Mobile: brand full-width then 2-col grid. */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand — full width on mobile, 2 cols on lg */}
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center text-[var(--accent-contrast)] font-bold text-sm">
                AJ
              </span>
              <span className="font-bold font-serif text-[var(--text)]">Ali Johar</span>
            </div>
            <p className="text-sm text-[var(--text-muted)] max-w-sm leading-relaxed mb-4">
              {t('tagline')}
            </p>
            <a
              href="mailto:info@alijohar.work"
              className="text-sm text-[var(--accent)] hover:underline"
            >
              info@alijohar.work
            </a>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-4">
              {t('servicesTitle')}
            </h3>
            <ul className="space-y-2.5">
              {svcs.map(svc => (
                <li key={svc}>
                  <a
                    href={`${homeHref}/#services`}
                    className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
                  >
                    {svc}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-4">
              {t('linksTitle')}
            </h3>
            <ul className="space-y-2.5">
              {links.map(link => {
                let href = link.href
                if (href.startsWith('#')) {
                  href = `${homeHref}${href}`
                } else if (href.startsWith('/') && href !== '/' && locale !== 'en') {
                  href = `/${locale}${href}`
                }
                return (
                  <li key={link.label}>
                    <a
                      href={href}
                      className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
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

          {/* Popular Case Studies */}
          {caseLinks.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-4">
                {t('popularCasesTitle')}
              </h3>
              <ul className="space-y-2.5">
                {caseLinks.map(link => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors leading-snug block"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Popular Blogs — hidden on desktop, visible on mobile/tablet */}
          {blogLinks.length > 0 && (
            <div className="lg:hidden">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-4">
                {t('popularBlogsTitle')}
              </h3>
              <ul className="space-y-2.5">
                {blogLinks.map(link => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors leading-snug block"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[var(--text-muted)]">Ali Johar &copy; {year} {t('rights')}</p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-[var(--text-muted)]">alijohar.work</p>
            <AdminLink
              loginHref={locale === 'en' ? '/login' : `/${locale}/login`}
              dashboardHref="/admin"
              adminLabel={t('admin')}
              dashboardLabel={t('dashboard')}
            />
          </div>
        </div>
      </div>
    </footer>
  )
}
