import { getTranslations } from 'next-intl/server'
import Link from 'next/link'

export default async function NotFound() {
  const t = await getTranslations('notFound')

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg)] px-5">
      <div className="text-center max-w-md">
        <div className="text-8xl font-bold font-serif text-[var(--accent)] mb-4">404</div>
        <h1 className="text-2xl font-bold font-serif text-[var(--text)] mb-4">{t('title')}</h1>
        <p className="text-[var(--text-muted)] mb-8">{t('sub')}</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-semibold transition-colors"
        >
          ← {t('cta')}
        </Link>
      </div>
    </div>
  )
}
