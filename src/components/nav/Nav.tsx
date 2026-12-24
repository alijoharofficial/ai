'use client'

import { useEffect, useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import ThemeToggle from './ThemeToggle'
import LanguageSwitcher from './LanguageSwitcher'
import styles from './Nav.module.css'

export default function Nav() {
  const t       = useTranslations()
  const locale  = useLocale()
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isHome = pathname === '/'

  return (
    <nav id="nav" className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <Link href="/" className={styles.logo}>
        <div className={styles.mark}>AJ</div>
        <div>
          <div className={styles.brandName}>Ali <span>Johar</span></div>
          <span className={styles.brandSub}>AI Growth Partner</span>
        </div>
      </Link>

      <ul className={styles.links}>
        {isHome ? (
          <>
            <li><a href="#services">{t('nav.services', { defaultValue: 'Services' })}</a></li>
            <li><a href="#how">{t('nav.process', { defaultValue: 'Process' })}</a></li>
            <li><a href="#results">{t('nav.results', { defaultValue: 'Results' })}</a></li>
            <li><a href="#automation">{t('nav.automation', { defaultValue: 'AI Automation' })}</a></li>
            <li><a href="#about">{t('nav.about', { defaultValue: 'About' })}</a></li>
          </>
        ) : (
          <li><Link href="/">{t('nav.back', { defaultValue: '← Home' })}</Link></li>
        )}
        <li>
          <Link href="/blogs">{t('index.navBlog', { defaultValue: 'Blog' })}</Link>
        </li>
      </ul>

      <div className={styles.actions}>
        <LanguageSwitcher />
        <ThemeToggle />
        {isHome && (
          <a href="#booking" className={styles.cta}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="3" y="4" width="18" height="18" rx="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            {t('index.navContact', { defaultValue: 'Free Strategy Call' })}
          </a>
        )}
      </div>
    </nav>
  )
}
