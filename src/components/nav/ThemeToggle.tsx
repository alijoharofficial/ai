'use client'

import { useEffect, useState } from 'react'
import styles from './ThemeToggle.module.css'

type Theme = 'dark' | 'light' | 'system'

function getTheme(): Theme {
  if (typeof window === 'undefined') return 'system'
  return (localStorage.getItem('aj_theme') as Theme) || 'system'
}

function applyTheme(theme: Theme) {
  const root = document.documentElement
  if (theme === 'dark') {
    root.setAttribute('data-theme', 'dark')
  } else if (theme === 'light') {
    root.setAttribute('data-theme', 'light')
  } else {
    // System: set attribute from OS preference so CSS stays in sync
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches
    root.setAttribute('data-theme', prefersDark ? 'dark' : 'light')
  }
  try { localStorage.setItem('aj_theme', theme) } catch {}
}

const CYCLE: Theme[] = ['dark', 'light', 'system']

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    setTheme(getTheme())
  }, [])

  const cycle = () => {
    const next = CYCLE[(CYCLE.indexOf(theme) + 1) % CYCLE.length]
    applyTheme(next)
    setTheme(next)
  }

  const icon  = theme === 'light' ? '☀️' : theme === 'system' ? '🖥' : '🌙'
  const label = theme === 'light' ? 'Light' : theme === 'system' ? 'System' : 'Dark'

  return (
    <button className={styles.btn} onClick={cycle} title="Toggle theme" aria-label={`Theme: ${label}`}>
      <span className={styles.icon}>{icon}</span>
      <span className={styles.label}>{label}</span>
    </button>
  )
}
