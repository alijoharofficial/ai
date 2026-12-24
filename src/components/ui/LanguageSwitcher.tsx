'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useLocale } from 'next-intl'
import { useTransition, useEffect } from 'react'

const LOCALES = [
  { code: 'en', label: 'English' },
  { code: 'zh', label: '中文' },
  { code: 'es', label: 'Español' },
  { code: 'ar', label: 'العربية' },
  { code: 'fr', label: 'Français' },
  { code: 'ms', label: 'Melayu' },
]

const LOCALE_CODES = LOCALES.map(l => l.code)

export default function LanguageSwitcher() {
  const locale   = useLocale()
  const router   = useRouter()
  const pathname = usePathname()
  const [, startTransition] = useTransition()

  // On first visit, detect browser language
  useEffect(() => {
    const stored = localStorage.getItem('aj_locale')
    if (!stored) {
      const browserLang = navigator.language.split('-')[0]
      if (LOCALE_CODES.includes(browserLang) && browserLang !== locale) {
        // Browser speaks a supported language different from current — mark auto-detected
        localStorage.setItem('aj_locale_auto', browserLang)
      }
    }
  }, [locale])

  function switchLocale(next: string) {
    // Remember the choice — this was manual
    localStorage.setItem('aj_locale', next)
    localStorage.setItem('aj_locale_manual', next)
    localStorage.removeItem('aj_locale_auto')
    // Clear any "prefer English" prompt dismissal when switching away from English
    // (let the prompt re-evaluate)
    if (next !== 'en') {
      document.cookie = 'lang_prompt_dismissed=; Max-Age=0; path=/'
    }
    const withoutLocale = pathname.replace(/^\/(en|zh|es|ar|fr|ms)/, '') || '/'
    const newPath = next === 'en' ? withoutLocale : `/${next}${withoutLocale}`
    startTransition(() => { router.push(newPath) })
  }

  const current = LOCALES.find(l => l.code === locale)

  return (
    <div className="relative group">
      <button
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] hover:bg-[var(--border)] text-xs font-medium text-[var(--text)] transition-colors"
        aria-label="Switch language"
        aria-haspopup="listbox"
      >
        <span>{current?.label ?? locale.toUpperCase()}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" className="text-[var(--text-muted)]" aria-hidden>
          <path d="M5 7L1 3h8L5 7z"/>
        </svg>
      </button>

      <div
        role="listbox"
        aria-label="Language options"
        className="absolute end-0 top-full mt-1.5 w-32 bg-[var(--surface)] border border-[var(--border)] rounded-xl shadow-[var(--shadow)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden"
      >
        {LOCALES.map(l => (
          <button
            key={l.code}
            role="option"
            aria-selected={locale === l.code}
            onClick={() => switchLocale(l.code)}
            className={`w-full text-start px-3.5 py-2 text-xs hover:bg-[var(--surface-2)] transition-colors ${
              locale === l.code
                ? 'text-[var(--accent)] font-semibold'
                : 'text-[var(--text)]'
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>
    </div>
  )
}
