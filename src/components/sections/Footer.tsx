import Link from 'next/link'

const SERVICES = [
  'AI Paid Media',
  'Analytics & Attribution',
  'GHL Automation',
  'Business Automation',
  'AI Growth Strategy',
]

export default function Footer({ locale }: { locale: string }) {
  const blogHref = locale === 'en' ? '/blogs' : `/${locale}/blogs`

  return (
    <footer className="bg-[var(--bg2)] border-t border-[var(--border)] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center text-white font-bold text-sm">
                AJ
              </span>
              <span className="font-bold text-[var(--text)]">Ali Johar</span>
            </div>
            <p className="text-sm text-[var(--muted)] max-w-xs leading-relaxed mb-6">
              AI Marketing &amp; Automation for SMEs. Precision paid media, CRM automation &amp; AI systems that drive measurable growth.
            </p>
            <div className="space-y-2 text-sm text-[var(--t2)]">
              <a href="mailto:info@alijohar.work" className="flex items-center gap-2 hover:text-[var(--accent)] transition-colors">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="3" width="12" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2" /><path d="M1 4L7 8.5L13 4" stroke="currentColor" strokeWidth="1.2" /></svg>
                info@alijohar.work
              </a>
              <a href="tel:+601737721678" className="flex items-center gap-2 hover:text-[var(--accent)] transition-colors">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 2C2.5 2 1.5 3 1.5 5.5C1.5 9 5 12.5 8.5 12.5C11 12.5 12 11.5 12 11.5L10.5 9.5C10.5 9.5 9.5 10 9 10C7.5 10 4 6.5 4 5C4 4.5 4.5 3.5 4.5 3.5L2.5 2Z" stroke="currentColor" strokeWidth="1.2" /></svg>
                +60 17-372 1678
              </a>
              <span className="flex items-center gap-2 text-[var(--muted)]">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="6" r="3" stroke="currentColor" strokeWidth="1.2" /><path d="M7 2C5 2 2 4.5 2 7C2 10 5 13 7 13C9 13 12 10 12 7C12 4.5 9 2 7 2Z" stroke="currentColor" strokeWidth="1.2" /></svg>
                Kuala Lumpur, Malaysia
              </span>
              <a
                href="https://www.linkedin.com/in/ali-johar/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[var(--accent)] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><path d="M2 2h2v2H2zM2 5h2v7H2zM5.5 5h2v1c.5-.8 1.3-1.2 2-1.2C10.8 4.8 12 6 12 8v4h-2V8.3c0-.8-.3-1.5-1-1.5s-1.5.6-1.5 1.5V12h-2V5z" /></svg>
                LinkedIn
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <div className="text-xs font-semibold text-[var(--text)] uppercase tracking-wider mb-4">Services</div>
            <ul className="space-y-2">
              {SERVICES.map(s => (
                <li key={s}>
                  <a href="#services" className="text-sm text-[var(--muted)] hover:text-[var(--accent)] transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <div className="text-xs font-semibold text-[var(--text)] uppercase tracking-wider mb-4">Quick Links</div>
            <ul className="space-y-2">
              {[
                { label: 'Results', href: '#results' },
                { label: 'AI Automation', href: '#automation' },
                { label: 'About', href: '#about' },
                { label: 'Blog', href: blogHref },
                { label: 'Book a Call', href: '#booking' },
              ].map(l => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-[var(--muted)] hover:text-[var(--accent)] transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--border)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--muted)]">© 2026 Ali Johar. All rights reserved.</p>
          <Link href="/login" className="text-xs text-[var(--muted)] hover:text-[var(--t2)] transition-colors">
            Login
          </Link>
        </div>
      </div>
    </footer>
  )
}
