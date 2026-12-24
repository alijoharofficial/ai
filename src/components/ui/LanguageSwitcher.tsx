'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useLocale } from 'next-intl'
import { useTransition } from 'react'

const LOCALES = [
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
  { code: 'es', label: 'ES' },
  { code: 'ar', label: 'AR' },
  { code: 'fr', label: 'FR' },
]

export default function LanguageSwitcher() {
  const locale  = useLocale()
  const router  = useRouter()
  const pathname = usePathname()
  const [, startTransition] = useTransition()

  function switchLocale(next: string) {
    // Strip current locale prefix and add new one
    const withoutLocale = pathname.replace(/^\/(en|zh|es|ar|fr)/, '') || '/'
    const newPath = next === 'en' ? withoutLocale : `/${next}${withoutLocale}`
    startTransition(() => {
      router.push(newPath)
    })
  }

  return (
    <div className="relative group">
      <button
        className="flex items-center gap-1 px-2 py-1 rounded-lg border border-[var(--border)] bg-[var(--bg3)] hover:bg-[var(--bg4)] transition-colors text-xs font-medium text-[var(--text)]"
        aria-label="Switch language"
      >
        {locale.toUpperCase()}
        <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" className="text-[var(--muted)]">
          <path d="M5 7L1 3h8L5 7z" />
        </svg>
      </button>
      <div className="absolute right-0 top-full mt-1 w-24 bg-[var(--bg3)] border border-[var(--border)] rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
        {LOCALES.map(l => (
          <button
            key={l.code}
            onClick={() => switchLocale(l.code)}
            className={`w-full text-left px-3 py-2 text-xs hover:bg-[var(--bg4)] transition-colors first:rounded-t-lg last:rounded-b-lg ${
              locale === l.code ? 'text-[var(--accent)] font-semibold' : 'text-[var(--text)]'
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>
    </div>
  )
}
