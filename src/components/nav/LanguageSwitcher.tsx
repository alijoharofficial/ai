'use client'

import { useState } from 'react'
import { useLocale } from 'next-intl'
import { usePathname, useRouter } from '@/i18n/navigation'
import styles from './LanguageSwitcher.module.css'

const LOCALES = [
  { code: 'en', label: 'English',   flag: '🇬🇧' },
  { code: 'zh', label: '中文',       flag: '🇨🇳' },
  { code: 'es', label: 'Español',   flag: '🇪🇸' },
  { code: 'ar', label: 'العربية',   flag: '🇸🇦' },
  { code: 'fr', label: 'Français',  flag: '🇫🇷' },
] as const

export default function LanguageSwitcher() {
  const locale   = useLocale()
  const router   = useRouter()
  const pathname = usePathname()
  const [open, setOpen]  = useState(false)

  const current = LOCALES.find(l => l.code === locale) ?? LOCALES[0]

  const select = (code: string) => {
    setOpen(false)
    router.replace(pathname, { locale: code })
  }

  return (
    <div className={styles.wrap} onBlur={() => setOpen(false)}>
      <button className={styles.btn} onClick={() => setOpen(o => !o)} title="Change language">
        <span>{current.code.toUpperCase()}</span>
        <svg viewBox="0 0 10 6" width="10" height="6" fill="currentColor">
          <path d="M0 0l5 6 5-6z"/>
        </svg>
      </button>
      {open && (
        <div className={styles.dropdown}>
          {LOCALES.map(l => (
            <button
              key={l.code}
              className={`${styles.option} ${l.code === locale ? styles.active : ''}`}
              onMouseDown={() => select(l.code)}
            >
              <span className={styles.flag}>{l.flag}</span>
              {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
