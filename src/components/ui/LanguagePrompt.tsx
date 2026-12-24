'use client'

import { useEffect, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { useRouter, usePathname } from 'next/navigation'

const NATIVE_NAMES: Record<string, string> = {
  zh: '中文', es: 'Español', ar: 'العربية', fr: 'Français', ms: 'Melayu',
}

function getCookie(name: string): string | undefined {
  if (typeof document === 'undefined') return undefined
  return document.cookie.split('; ').find(r => r.startsWith(name + '='))?.split('=')[1]
}
function setCookie(name: string, days: number) {
  const d = new Date(); d.setDate(d.getDate() + days)
  document.cookie = `${name}=1; expires=${d.toUTCString()}; path=/; SameSite=Lax`
}

function isBot(): boolean {
  if (typeof navigator === 'undefined') return false
  return /bot|crawl|spider|slurp|mediapartners/i.test(navigator.userAgent)
}

export default function LanguagePrompt() {
  const locale  = useLocale()
  const t       = useTranslations('langPrompt')
  const router  = useRouter()
  const pathname = usePathname()
  const [show, setShow] = useState(false)

  useEffect(() => {
    // Only show on non-English pages
    if (locale === 'en') return
    // Skip bots
    if (isBot()) return

    const isDebug = typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('debugLang') === '1'

    if (!isDebug) {
      // Skip if already dismissed
      if (getCookie('lang_prompt_dismissed')) return
      // Skip if language was manually chosen
      if (localStorage.getItem('aj_locale_manual')) return
    }

    // Show after 1.5s delay
    const timer = setTimeout(() => setShow(true), 1500)
    return () => clearTimeout(timer)
  }, [locale])

  function dismiss() {
    setShow(false)
    setCookie('lang_prompt_dismissed', 30)
  }

  function switchToEn() {
    dismiss()
    localStorage.setItem('aj_locale', 'en')
    const withoutLocale = pathname.replace(/^\/(zh|es|ar|fr|ms)/, '') || '/'
    router.push(withoutLocale)
  }

  if (!show) return null

  const isRtl = locale === 'ar'
  const nativeName = NATIVE_NAMES[locale] ?? locale

  return (
    <>
      {/* Slide-up animation */}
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
        aria-label={isRtl ? 'خيار اللغة' : 'Language preference'}
        dir={isRtl ? 'rtl' : 'ltr'}
        className="lang-prompt-enter fixed bottom-4 z-[9999] w-[calc(100%-2rem)] max-w-sm
          mx-4 sm:mx-0 sm:w-[380px]
          sm:bottom-6 sm:end-6
          bg-[var(--surface)] border border-[var(--border)]
          rounded-xl p-5
          shadow-[var(--shadow)]
          [data-theme=dark]:shadow-none [data-theme=dark]:ring-1 [data-theme=dark]:ring-[var(--accent)]/10"
        style={{ insetInlineEnd: undefined, left: undefined, right: undefined }}
        onKeyDown={e => { if (e.key === 'Escape') dismiss() }}
      >
        {/* Close button */}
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
            onClick={switchToEn}
            className="px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-sm font-semibold transition-colors"
          >
            {t('switchToEn')}
          </button>
          <button
            onClick={dismiss}
            className="px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] hover:bg-[var(--border)] text-[var(--text)] text-sm font-medium transition-colors"
          >
            {t('stay', { lang: nativeName })}
          </button>
        </div>
      </div>
    </>
  )
}
