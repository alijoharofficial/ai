'use client'

import { useRef, useState, useEffect } from 'react'
import { useLocale } from 'next-intl'
import { usePathname, useRouter } from '@/i18n/navigation'

const LOCALES = [
  { code: 'en', label: 'English' },
  { code: 'ms', label: 'Bahasa Melayu' },
  { code: 'zh', label: '中文' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'ar', label: 'العربية' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
] as const

export default function LanguageSwitcher() {
  const locale   = useLocale()
  const router   = useRouter()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [])

  const current = LOCALES.find(l => l.code === locale) ?? LOCALES[0]

  function select(code: string) {
    setOpen(false)
    // Save the user's explicit choice so the middleware won't override it
    try {
      const d = new Date()
      d.setFullYear(d.getFullYear() + 1)
      document.cookie = `aj_lang_choice=${code}; expires=${d.toUTCString()}; path=/; SameSite=Lax`
    } catch {}
    router.replace(pathname, { locale: code })
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Switch language"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] hover:bg-[var(--border)] text-xs font-medium text-[var(--text)] transition-colors"
      >
        <span>{current.label}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" className="text-[var(--text-muted)]" aria-hidden>
          <path d="M5 7L1 3h8L5 7z"/>
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Language options"
          className="absolute end-0 top-full mt-1.5 w-40 bg-[var(--surface)] border border-[var(--border)] rounded-xl shadow-[var(--shadow)] z-50 overflow-hidden py-1"
        >
          {LOCALES.map(l => (
            <button
              key={l.code}
              role="option"
              aria-selected={locale === l.code}
              onClick={() => select(l.code)}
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
      )}
    </div>
  )
}
