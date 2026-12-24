'use client'

import { useEffect, useState } from 'react'

type Theme = 'dark' | 'light' | 'system'

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    const stored = localStorage.getItem('aj_theme') as Theme | null
    setTheme(stored ?? 'dark')
  }, [])

  function apply(t: Theme) {
    setTheme(t)
    localStorage.setItem('aj_theme', t)
    const root = document.documentElement
    if (t === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      root.setAttribute('data-theme', prefersDark ? 'dark' : 'light')
    } else {
      root.setAttribute('data-theme', t)
    }
  }

  const icon = theme === 'light' ? '☀️' : theme === 'system' ? '🖥' : '🌙'

  return (
    <button
      onClick={() => apply(theme === 'dark' ? 'light' : theme === 'light' ? 'system' : 'dark')}
      className="w-8 h-8 flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg3)] hover:bg-[var(--bg4)] transition-colors text-sm"
      aria-label="Toggle theme"
      title={`Theme: ${theme}`}
    >
      {icon}
    </button>
  )
}
