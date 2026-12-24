'use client'

import { useEffect, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { useRouter, usePathname } from '@/i18n/navigation'

const SUPPORTED_NON_EN = ['ms', 'zh', 'ta', 'ar', 'es', 'fr']
const NATIVE_NAMES: Record<string, string> = {
  ms: 'Bahasa Melayu',
  zh: '中文',
  ta: 'தமிழ்',
  ar: 'العربية',
  es: 'Español',
  fr: 'Français',
}

function getCookie(name: string): string | undefined {
  if (typeof document === 'undefined') return undefined
  return document.cookie.split('; ').find(r => r.startsWith(name + '='))?.split('=')[1]
}

function setCookie(name: string, days: number) {
  const d = new Date(); d.setDate(d.getDate() + days)
  document.cookie = `${name}=1; expires=${d.toUTCString()}; path=/; SameSite=Lax`
}

export default function LanguagePrompt() {
  const locale   = useLocale()
  const t        = useTranslations('langPrompt')
  const router   = useRouter()
  const pathname = usePathname()
  const [show, setShow] = useState(false)

  useEffect(() => {
    // Only show on English pages
    if (locale !== 'en') return
    // Skip if already dismissed
    if (getCookie('lang_prompt_dismissed')) return

    // Check if any browser language matches a supported non-English locale
    const browserLangs = navigator.languages ?? [navigator.language]
    const match = browserLangs
      .map(l => l.split('-')[0].toLowerCase())
      .find(l => SUPPORTED_NON_EN.includes(l))

    if (!match) return

    const timer = setTimeout(() => setShow(true), 1500)
    return () => clearTimeout(timer)
  }, [locale])

  function dismiss() {
    setShow(false)
    setCookie('lang_prompt_dismissed', 30)
  }

  function switchLocale(code: string) {
    dismiss()
    router.replace(pathname, { locale: code })
  }

  if (!show) return null

  // Find the first browser language that matches
  const browserLangs = typeof navigator !== 'undefined' ? (navigator.languages ?? [navigator.language]) : []
  const matchedCode = browserLangs
    .map(l => l.split('-')[0].toLowerCase())
    .find(l => SUPPORTED_NON_EN.includes(l)) ?? 'en'
  const nativeName = NATIVE_NAMES[matchedCode] ?? matchedCode

  return (
    <>
      <style>{`
        @keyframes slideUpPrompt {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .lang-prompt-enter {
          animation: slideUpPrompt 0.35s cubic-bezier(.22,.68,0,1.2) forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .lang-prompt-enter { animation: none; }
        }
      `}</style>

      <div
        role="dialog"
        aria-modal="false"
        aria-label="Language preference"
        className="lang-prompt-enter fixed bottom-4 z-[9999] w-[calc(100%-2rem)] max-w-sm
          mx-4 sm:mx-0 sm:w-[380px]
          sm:bottom-6 sm:end-6
          bg-[var(--surface)] border border-[var(--border)]
          rounded-xl p-5
          shadow-[var(--shadow)]"
        onKeyDown={e => { if (e.key === 'Escape') dismiss() }}
      >
        <button
          onClick={dismiss}
          className="absolute top-3 end-3 w-7 h-7 flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors"
          aria-label={t('close')}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
            <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>

        <p className="text-sm font-medium text-[var(--text)] pe-6 mb-4">
          {t('viewing', { lang: nativeName })}
        </p>

        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => switchLocale(matchedCode)}
            className="px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-sm font-semibold transition-colors"
          >
            {t('switch', { lang: nativeName })}
          </button>
          <button
            onClick={dismiss}
            className="px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] hover:bg-[var(--border)] text-[var(--text)] text-sm font-medium transition-colors"
          >
            {t('stayEn')}
          </button>
        </div>
      </div>
    </>
  )
}
